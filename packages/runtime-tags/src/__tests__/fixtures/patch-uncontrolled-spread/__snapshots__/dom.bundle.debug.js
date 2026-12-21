// template.marko
const $template = "<input class=left><input class=typed>";
const $walks = " b b";
const $setup = ($_) => {};
const $input_attrs__script = _script("__tests__/template.marko/effect/input_attrs#0", ($scope) => {
	_attrs_script($scope, "#input/0");
	_attrs_script($scope, "#input/1");
});
const $input_attrs = /*@__PURE__*/ _const("input_attrs", ($scope) => {
	_attrs_partial($scope, "#input/0", $scope.input_attrs, { class: 1 }, _controllable_input);
	_attrs_partial($scope, "#input/1", $scope.input_attrs, { class: 1 }, _controllable_input);
	$input_attrs__script($scope);
});
const $input = ($scope, input) => $input_attrs($scope, input.attrs);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
