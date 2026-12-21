import { DOCUMENT_SETUP_ID } from "../../common/meta";
import { _resumed } from "../resume";

// TODO: Support switching document layouts in place so a reload cannot lose a POST result.
_resumed[DOCUMENT_SETUP_ID] = (_?: never) => {
  throw MARKO_DEBUG
    ? new Error("A patch cannot replace the document layout.")
    : 0;
};
