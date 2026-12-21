import { resetSubmitted } from "../controllable";
import { installFormReset } from "./apply";

// A `patch()` started in a submit's dispatch resets the form it submitted after the
// flush that applied that form's content (`runFlush`).
installFormReset(resetSubmitted);
