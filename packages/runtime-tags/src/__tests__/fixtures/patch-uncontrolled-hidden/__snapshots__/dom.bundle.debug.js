// template.marko
const $template = "<form><input type=hidden name=id></form>";
const $walks = "D l";
const $input_id = /*@__PURE__*/ _const("input_id", ($scope) => _attr_input_value($scope, "#input/0", $scope.input_id, undefined, _attr_input_value_attribute_default));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _attr_input_value_script($scope, "#input/0"));
const $setup = $setup__script;
const $input = ($scope, input) => $input_id($scope, input.id);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D l", $setup, $input);
