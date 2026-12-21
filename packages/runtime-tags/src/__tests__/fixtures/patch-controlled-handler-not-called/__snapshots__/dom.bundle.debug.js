// template.marko
const $template = "<form><input></form>";
const $walks = "D l";
const $input_q = /*@__PURE__*/ _const("input_q", ($scope) => _attr_input_value($scope, "#input/0", $scope.input_q, $valueChange));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _attr_input_value_script($scope, "#input/0"));
const $setup = $setup__script;
const $input = ($scope, input) => $input_q($scope, input.q);
function $valueChange(v) {
	console.log("change", v);
}
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D l", $setup, $input);
