import { TopBar } from "./TopBar";

// Inner pages share the home page's top bar, with a hairline under it
// since there is no threshold to separate it from the content.
export function SubpageHeader() {
  return <TopBar bordered />;
}
