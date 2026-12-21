// template.marko
const $template = "<form><input><button type=reset></button></form><p> </p><h1> </h1>";
const $walks = "D lD lD l";
const $draft = _let("draft/6", ($scope) => {
	_attr_input_value($scope, "#input/0", $scope.draft, $valueChange($scope));
	_text($scope["#text/1"], $scope.draft);
});
const $input_q = ($scope, input_q) => {
	_text($scope["#text/2"], input_q);
	$draft($scope, input_q);
};
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _attr_input_value_script($scope, "#input/0"));
const $setup = $setup__script;
const $input = ($scope, input) => $input_q($scope, input.q);
const $valueChange = ($scope) => (_new_draft) => $draft($scope, _new_draft);
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
