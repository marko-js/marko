// Values ride patch wire keys as one digit (`n<type><accessor>`), so
// kinds must stay in 0-9.
export const InputChecked = 0;
export const InputCheckedValue = 1;
export const InputValue = 2;
export const SelectValue = 3;
export const DetailsOrDialogOpen = 4;
export const None = 5;
// A patch's `<input>` value entry whose client render passes main's
// `_attr_input_value_dynamic_default` or `_attr_input_value_attribute_default`.
export const InputValueDynamic = 6;
export const InputValueAttribute = 7;

type Self = typeof import("./controlled-type");
export type Value = Self[keyof Self];
