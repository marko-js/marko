// template.marko
const $template = "<form><input type=checkbox><button type=reset></button></form>";
const $walks = "D l";
const $input_on = /*@__PURE__*/ _const("input_on", ($scope) => _attr_input_checked($scope, "#input/0", $scope.input_on, $checkedChange));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _attr_input_checked_script($scope, "#input/0"));
const $setup = $setup__script;
const $input = ($scope, input) => $input_on($scope, input.on);
function $checkedChange(v) {
	console.log("change", v);
}
_resumed["__tests__/template.marko/fn/$checkedChange#0"] = $checkedChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D l", $setup, $input);
