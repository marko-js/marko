// template.marko
const $template = "<form><input></form>";
const $walks = "D l";
const $setup = ($_) => {};
const $input_v = /*@__PURE__*/ _const("input_v", ($scope) => _attr_input_value_dynamic_default($scope, "#input/0", $scope.input_v));
const $input_type = ($scope, input_type) => _attr($scope["#input/0"], "type", input_type);
const $input = ($scope, input) => {
	$input_type($scope, input.type);
	$input_v($scope, input.v);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D l", 0, $input);
