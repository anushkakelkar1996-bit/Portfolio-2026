// True once the first page of a visit has hydrated. It lives in module scope,
// so it survives moving between pages inside the site and resets on a full
// page load. The intro reads it to play only when someone arrives fresh.
export const boot = { hydrated: false };
