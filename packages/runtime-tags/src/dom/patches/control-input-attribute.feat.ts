import { ControlledType } from "../../common/types";
import { _attr_input_value_attribute_default } from "../controllable";
import { controlPatchers } from "./control.feat";

// A static `type=` whose value is its attribute compiles only with a nullish
// `valueChange`, so its entry runs the default writer alone.
controlPatchers[ControlledType.InputValueAttribute] =
  _attr_input_value_attribute_default;
