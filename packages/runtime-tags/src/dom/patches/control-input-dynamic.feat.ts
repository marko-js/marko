import { type Accessor, ControlledType, type Scope } from "../../common/types";
import {
  _attr_input_value,
  _attr_input_value_dynamic_default,
} from "../controllable";
import { controlPatchers } from "./control.feat";

controlPatchers[ControlledType.InputValueDynamic] = (
  scope: Scope,
  accessor: Accessor,
  value: unknown,
  handler: unknown,
) =>
  _attr_input_value(
    scope,
    accessor,
    value,
    handler,
    _attr_input_value_dynamic_default,
  );
