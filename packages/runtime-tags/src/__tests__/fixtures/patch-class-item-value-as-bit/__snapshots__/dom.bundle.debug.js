// template.marko
const $template = "<span class=badge>x</span>";
const $walks = " b";
const $setup = ($_) => {};
const $input_user = ($scope, input_user) => _attr_class_item($scope["#span/0"], "admin", input_user);
const $input = ($scope, input) => $input_user($scope, input.user);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
