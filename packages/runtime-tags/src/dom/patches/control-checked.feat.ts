import { ControlledType } from "../../common/types";
import { _attr_input_checked } from "../controllable";
import { controlPatchers } from "./control.feat";

controlPatchers[ControlledType.InputChecked] = _attr_input_checked;
