// template.marko
const $template = "<input>";
const $walks = " b";
const $setup = ($_) => {};
const $input_pick__script = _script("__tests__/template.marko/effect/input_pick#0", ($scope) => _attrs_script($scope, "#input/0"));
const $input_pick = /*@__PURE__*/ _const("input_pick", ($scope) => {
	_attrs($scope, "#input/0", $scope.input_pick, _controllable_input);
	$input_pick__script($scope);
});
const $input = ($scope, input) => $input_pick($scope, input.pick);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
