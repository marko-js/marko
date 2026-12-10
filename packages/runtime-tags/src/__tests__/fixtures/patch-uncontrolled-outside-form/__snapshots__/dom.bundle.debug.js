// template.marko
const $template = "<input class=left><input class=typed>";
const $walks = " b b";
const $setup = ($_) => {};
const $input_q = /*@__PURE__*/ _const("input_q", ($scope) => {
	_attr_input_value_default($scope, "#input/0", $scope.input_q);
	_attr_input_value_default($scope, "#input/1", $scope.input_q);
});
const $input = ($scope, input) => $input_q($scope, input.q);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
