// template.marko
const $template = "<meta name=description>";
const $walks = " b";
const $setup = ($_) => {};
const $input_text = ($scope, input_text) => _attr($scope["#meta/0"], "content", input_text);
const $input = ($scope, input) => $input_text($scope, input.text);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
