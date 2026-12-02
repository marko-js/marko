import {
  _controllable_input,
  _controllable_open,
  _controllable_select,
  _controllable_textarea,
  controllableSpreadHelpers,
} from "./controllable";
// A run-time tag name can be any controllable, so its page enables them all.
import "./controllable-input.feat";
import "./controllable-open.feat";
import "./controllable-select.feat";

controllableSpreadHelpers.input = _controllable_input;
controllableSpreadHelpers.textarea = _controllable_textarea;
controllableSpreadHelpers.select = _controllable_select;
controllableSpreadHelpers.details = controllableSpreadHelpers.dialog =
  _controllable_open;
