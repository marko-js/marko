// template.marko
const $template = "<input><input><details><summary>s</summary></details>";
const $walks = " b b b";
const $setup = ($_) => {};
const $input_field__script = _script("__tests__/template.marko/effect/input_field#2", ($scope) => _attrs_script($scope, "#input/0"));
const $input_field = /*@__PURE__*/ _const("input_field", ($scope) => {
	_attrs($scope, "#input/0", $scope.input_field, _controllable_input);
	$input_field__script($scope);
});
const $input_box__script = _script("__tests__/template.marko/effect/input_box#1", ($scope) => _attrs_script($scope, "#input/1"));
const $input_box = /*@__PURE__*/ _const("input_box", ($scope) => {
	_attrs($scope, "#input/1", $scope.input_box, _controllable_input);
	$input_box__script($scope);
});
const $input_more__script = _script("__tests__/template.marko/effect/input_more#0", ($scope) => _attrs_script($scope, "#details/2"));
const $input_more = /*@__PURE__*/ _const("input_more", ($scope) => {
	_attrs($scope, "#details/2", $scope.input_more, _controllable_open);
	$input_more__script($scope);
});
const $input = ($scope, input) => {
	$input_field($scope, input.field);
	$input_box($scope, input.box);
	$input_more($scope, input.more);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
