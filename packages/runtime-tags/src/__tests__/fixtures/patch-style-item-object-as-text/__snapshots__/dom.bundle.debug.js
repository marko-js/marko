// template.marko
const $template = "<span style=display:block>x</span>";
const $walks = " b";
const $setup = ($_) => {};
const $input_color = ($scope, input_color) => _attr_style_item($scope["#span/0"], "color", input_color);
const $input = ($scope, input) => $input_color($scope, input.color);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
