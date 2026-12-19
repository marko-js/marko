export const version: string;
export const tagDiscoveryDirs: string[];
export const preferAPI: "class";
export const taglibs: any;
export const optionalTaglibs: any;
export const classTaglibs: boolean;
/** What compiles, by id: a hook its taglibs name, the entry builder or a visitor (`transform`, `analyze`, `translate`). */
export function load(id: string): unknown;
export const getRuntimeEntryFiles: any;
