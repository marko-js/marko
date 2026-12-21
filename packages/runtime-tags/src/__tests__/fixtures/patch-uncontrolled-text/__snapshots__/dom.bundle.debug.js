// template.marko
const $template = "<form><input class=left><input class=typed><input class=set><textarea class=note></textarea></form>";
const $walks = "D b b b l";
const $setup = ($_) => {};
const $input_q = /*@__PURE__*/ _const("input_q", ($scope) => {
	_attr_input_value_default($scope, "#input/0", $scope.input_q);
	_attr_input_value_default($scope, "#input/1", $scope.input_q);
	_attr_input_value_default($scope, "#input/2", $scope.input_q);
	_attr_textarea_value_default($scope, "#textarea/3", $scope.input_q);
});
const $input = ($scope, input) => $input_q($scope, input.q);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
