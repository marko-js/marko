import * as tagsAPI from "@marko/runtime-tags/translator";

import * as classAPI from "./translator/index";

export const {
  version,
  preferAPI,
  tagDiscoveryDirs,
  classTaglibs,
  optionalTaglibs,
  taglibs,
  getRuntimeEntryFiles,
  load,
} = tagsAPI.createInteropTranslator(classAPI);
