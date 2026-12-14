// template.marko
const $template = "<form><input type=checkbox class=left><input type=checkbox class=checked></form>";
const $walks = "D b l";
const $setup = ($_) => {};
const $input_on = /*@__PURE__*/ _const("input_on", ($scope) => {
	_attr_input_checked_default($scope, "#input/0", $scope.input_on);
	_attr_input_checked_default($scope, "#input/1", $scope.input_on);
});
const $input = ($scope, input) => $input_on($scope, input.on);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
