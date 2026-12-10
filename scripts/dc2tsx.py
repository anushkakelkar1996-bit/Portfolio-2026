#!/usr/bin/env python3
"""Convert a canvas .dc.html board into a React component (TSX) + scoped CSS.

usage: dc2tsx.py <in.dc.html> <Name> <out_dir>
Writes <out_dir>/<Name>.tsx and <out_dir>/<name>.css.
"""
import html, json, re, sys
from html.parser import HTMLParser

src, NAME, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
SCOPE = f"tzb-{NAME}"
raw = open(src).read()

# ---------- pieces ----------
xdc = raw[raw.index("<x-dc>") + 6: raw.index("</x-dc>")]
helmet = re.search(r"<helmet>(.*?)</helmet>", xdc, re.S)
css = "".join(re.findall(r"<style[^>]*>(.*?)</style>", helmet.group(1), re.S)) if helmet else ""
tpl = xdc[helmet.end():] if helmet else xdc
script = re.search(r"<script type=\"text/x-dc\"[^>]*>(.*?)</script>", raw, re.S).group(1)
props_m = re.search(r"data-props='([^']*)'", raw)
defaults = {}
if props_m:
    for k, v in json.loads(props_m.group(1)).items():
        if not k.startswith("$") and isinstance(v, dict) and "default" in v:
            defaults[k] = v["default"]

# ---------- CSS scoping ----------
def split_top(css):
    """yield (prelude, body) for top-level blocks; handles nesting."""
    i, n = 0, len(css)
    out = []
    while i < n:
        j = css.find("{", i)
        if j < 0:
            break
        pre = css[i:j].strip()
        depth, k = 1, j + 1
        while k < n and depth:
            if css[k] == "{": depth += 1
            elif css[k] == "}": depth -= 1
            k += 1
        out.append((pre, css[j + 1:k - 1]))
        i = k
    return out

kf_names = set(re.findall(r"@keyframes\s+([\w-]+)", css))

def kf(name):
    return name

def fix_anim(body):
    def rep(m):
        val = m.group(2)
        for n in sorted(kf_names, key=len, reverse=True):
            val = re.sub(r"(?<![\w-])" + re.escape(n) + r"(?![\w-])", kf(n), val)
        return m.group(1) + val
    return re.sub(r"(animation(?:-name)?\s*:)([^;}]*)", rep, body)

def scope_sel(sel):
    parts = []
    for s in sel.split(","):
        s = s.strip()
        if not s:
            continue
        s = re.sub(r"^(html|body|:root)\b", "", s).strip()
        parts.append(f".{SCOPE} {s}" if s else f".{SCOPE}")
    return ",".join(parts)

def scope(css):
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    out = []
    for pre, body in split_top(css):
        if pre.startswith("@keyframes"):
            name = pre.split()[1]
            out.append(f"@keyframes {kf(name)}{{{body}}}")
        elif pre.startswith("@media") or pre.startswith("@supports"):
            out.append(f"{pre}{{{scope(body)}}}")
        elif pre.startswith("@"):
            out.append(f"{pre}{{{body}}}")
        else:
            out.append(f"{scope_sel(pre)}{{{fix_anim(body)}}}")
    return "\n".join(out)

# ---------- template tree ----------
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}

class Node:
    def __init__(self, tag, attrs):
        self.tag, self.attrs, self.kids = tag, attrs, []

class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root", [])
        self.stack = [self.root]
    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs)
        self.stack[-1].kids.append(n)
        if tag not in VOID:
            self.stack.append(n)
    def handle_startendtag(self, tag, attrs):
        self.stack[-1].kids.append(Node(tag, attrs))
    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return
    def handle_data(self, d):
        self.stack[-1].kids.append(d)

p = P()
p.feed(tpl)

SVG_ATTRS = {a.lower(): a for a in ["viewBox", "preserveAspectRatio", "gradientUnits", "gradientTransform", "patternUnits", "stdDeviation", "markerWidth", "markerHeight", "refX", "refY"]}
EVENTS = {"onclick": "onClick", "onclickcapture": "onClickCapture", "onmouseenter": "onMouseEnter", "onmouseleave": "onMouseLeave",
          "onpointerdown": "onPointerDown", "onpointerup": "onPointerUp", "onchange": "onChange", "oninput": "onInput",
          "onkeydown": "onKeyDown", "onmousedown": "onMouseDown", "onmouseup": "onMouseUp", "onfocus": "onFocus", "onblur": "onBlur"}
ATTR_MAP = {"class": "className", "for": "htmlFor", "tabindex": "tabIndex", "readonly": "readOnly", "maxlength": "maxLength",
            "colspan": "colSpan", "rowspan": "rowSpan", "autoplay": "autoPlay", "playsinline": "playsInline", "srcset": "srcSet",
            "crossorigin": "crossOrigin", "autocomplete": "autoComplete", "contenteditable": "contentEditable"}
HOLE = re.compile(r"\{\{\s*(.*?)\s*\}\}")

def expr(e, scope_vars):
    e = e.strip()
    if e in ("true", "false", "null") or re.fullmatch(r"-?\d+(\.\d+)?", e):
        return e
    if re.fullmatch(r"'[^']*'|\"[^\"]*\"", e):
        return e
    root = re.match(r"[A-Za-z_$][\w$]*", e)
    if root and root.group(0) in scope_vars:
        return e
    return "v." + e

def attr_value(val, scope_vars, style=False):
    if val is None:
        return "{true}"
    m = HOLE.fullmatch(val.strip())
    if m and not style:
        return "{" + expr(m.group(1), scope_vars) + "}"
    if HOLE.search(val):
        parts, last = [], 0
        for h in HOLE.finditer(val):
            parts.append(val[last:h.start()].replace("`", "\\`").replace("${", "\\${"))
            parts.append("${" + expr(h.group(1), scope_vars) + "}")
            last = h.end()
        parts.append(val[last:].replace("`", "\\`").replace("${", "\\${"))
        t = "`" + "".join(parts) + "`"
        return "{sx(" + t + ")}" if style else "{" + t + "}"
    if style:
        return "{sx(" + json.dumps(val) + ")}"
    return json.dumps(val)

def camel(k):
    return re.sub(r"-([a-z])", lambda m: m.group(1).upper(), k)

def jsx_attrs(n, scope_vars):
    out = []
    for k, v in n.attrs:
        if k.startswith("hint-") or k in ("data-dc-script",):
            continue
        if k == "style":
            if v is not None:
                v = re.sub(r"(^|;)\s*zoom\s*:[^;]*", r"\1", v)
            out.append(f"style={attr_value(v, scope_vars, style=True)}")
            continue
        if k in EVENTS:
            out.append(f"{EVENTS[k]}={attr_value(v, scope_vars)}")
            continue
        if k in SVG_ATTRS:
            name = SVG_ATTRS[k]
        elif k in ATTR_MAP:
            name = ATTR_MAP[k]
        elif k.startswith("aria-") or k.startswith("data-"):
            name = k
        elif "-" in k or ":" in k:
            name = camel(k.replace(":", "-"))
        else:
            name = k
        if k in ("disabled", "checked", "selected", "hidden", "open") and v is not None and not HOLE.search(v):
            out.append(f"{name}={{true}}")
            continue
        out.append(f"{name}={attr_value(v, scope_vars)}")
    return (" " + " ".join(out)) if out else ""

def text(t, scope_vars, pre):
    if not pre:
        t = re.sub(r"\s+", " ", t)
        if not t.strip():
            return " " if t else ""
    out, last = [], 0
    for h in HOLE.finditer(t):
        if t[last:h.start()]:
            out.append("{" + json.dumps(t[last:h.start()]) + "}")
        out.append("{" + expr(h.group(1), scope_vars) + "}")
        last = h.end()
    if t[last:]:
        out.append("{" + json.dumps(t[last:]) + "}")
    return "".join(out)

imports = set()

def render(n, scope_vars, pre=False, ki=[0]):
    if isinstance(n, str):
        return text(n, scope_vars, pre)
    tag = n.tag
    kids = lambda sv=scope_vars, pr=pre: "".join(render(k, sv, pr or tag == "pre") for k in n.kids)
    a = dict(n.attrs)
    if tag == "sc-if":
        cond = HOLE.fullmatch(a["value"].strip()).group(1)
        return "{(" + expr(cond, scope_vars) + ") ? (<>" + kids() + "</>) : null}"
    if tag == "sc-for":
        lst = HOLE.fullmatch(a["list"].strip()).group(1)
        var = a["as"]
        sv = scope_vars | {var}
        return "{(" + expr(lst, scope_vars) + " || []).map((" + var + ", " + var + "_i) => (<Fragment key={" + var + "_i}>" + kids(sv) + "</Fragment>))}"
    if tag == "dc-import":
        comp = a["name"]
        imports.add(comp)
        props = []
        for k, v in n.attrs:
            if k in ("name",) or k.startswith("hint-"):
                continue
            props.append(f"{camel(k)}={attr_value(v, scope_vars)}")
        w, h = (a.get("hint-size") or "1200px,780px").replace("px", "").split(",")
        return f"<Fit w={{{w}}} h={{{h}}}><{comp} {' '.join(props)} /></Fit>"
    if tag in ("script", "style", "link", "helmet"):
        return ""
    attrs = jsx_attrs(n, scope_vars)
    if tag == "textarea":
        t = "".join(k for k in n.kids if isinstance(k, str))
        return f"<textarea{attrs} defaultValue={{{json.dumps(t)}}} />"
    if tag in VOID:
        return f"<{tag}{attrs} />"
    return f"<{tag}{attrs}>{kids()}</{tag}>"

body = "".join(render(k, set()) for k in p.root.kids)

# ---------- logic ----------
logic = script.replace("class Component extends DCLogic", f"class {NAME}Logic extends DCLogic", 1)
imp = "".join(f'import {{ {c} }} from "./{c}";\n' for c in sorted(imports))
tsx = f'''// @ts-nocheck
/* eslint-disable */
"use client";
// Converted from the design canvas board {src.split("/")[-1]} by dc2tsx.py.
import {{ Fragment }} from "react";
import {{ DCLogic, sx, useDC }} from "./dc";
import {{ Fit }} from "@/components/hcp-funding/Fit";
{imp}import "./{NAME.lower()}.css";

{logic.strip()}

const DEFAULTS = {json.dumps(defaults)};

export function {NAME}(props) {{
  const v = useDC({NAME}Logic, {{ ...DEFAULTS, ...props }});
  return (<div className="{SCOPE}">{body}</div>);
}}
'''
open(f"{OUT}/{NAME}.tsx", "w").write(tsx)
open(f"{OUT}/{NAME.lower()}.css", "w").write(f"/* Scoped from {src.split('/')[-1]} by dc2tsx.py */\n" + scope(css) + "\n")
print(NAME, "ok", len(tsx), "imports", sorted(imports), "defaults", defaults)
