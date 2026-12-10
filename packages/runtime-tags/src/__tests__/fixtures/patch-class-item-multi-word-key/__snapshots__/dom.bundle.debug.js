// template.marko
const $template = "<span class=badge>x</span>";
const $walks = " b";
const $setup = ($_) => {};
const $input_on = ($scope, input_on) => _attr_class_names($scope["#span/0"], "is-on now", input_on);
const $input = ($scope, input) => $input_on($scope, input.on);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
