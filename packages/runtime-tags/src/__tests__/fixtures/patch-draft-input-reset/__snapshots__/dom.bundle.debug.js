// template.marko
const $template = "<form><input><button type=reset></button></form><p> </p>";
const $walks = "D lD l";
const $d = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_d#5/fill", "d/5", ($scope) => {
	_attr_input_value($scope, "#input/0", $scope.d, $valueChange($scope));
	_text($scope["#text/1"], $scope.d);
});
const $input_x = $d;
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _attr_input_value_script($scope, "#input/0"));
const $setup = $setup__script;
const $input = ($scope, input) => $input_x($scope, input.x);
const $valueChange = ($scope) => (_new_d) => $d($scope, _new_d);
_resumed["__tests__/template.marko_0/valueChange"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
