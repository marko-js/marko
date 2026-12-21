// template.marko
const $template = "<input type=checkbox>";
const $walks = " b";
const $setup = ($_) => {};
const $input_checked__OR__input_v = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_checked+input_v#0", 5, ($scope) => _attr_input_checkedValue_default($scope, "#input/0", $scope.input_checked, $scope.input_v));
const $input_checked = /*@__PURE__*/ _const("input_checked", $input_checked__OR__input_v);
const $input_v = /*@__PURE__*/ _const("input_v", $input_checked__OR__input_v);
const $input = ($scope, input) => {
	$input_checked($scope, input.checked);
	$input_v($scope, input.v);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
