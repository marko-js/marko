// template.marko
const $template = "<form><input type=submit></form>";
const $walks = "D l";
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => _attr_input_value($scope, "#input/0", $scope.input_label, undefined, _attr_input_value_attribute_default));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _attr_input_value_script($scope, "#input/0"));
const $setup = $setup__script;
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D l", $setup, $input);
