// theme.ts
const base = "color:blue";

// template.marko
const $template = /*@__PURE__*/ (() => `<div style="${_attr_style_text(base)}"></div>`)();
const $walks = " b";
const $setup = ($_) => {};
const $input_tint = ($scope, input_tint) => _attr_style_item($scope["#div/0"], "color", input_tint);
const $input = ($scope, input) => $input_tint($scope, input.tint);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
