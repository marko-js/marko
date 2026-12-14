// template.marko
const $template = "<p><!> <!></p>";
const $walks = "D%c%l";
const $setup = ($_) => {};
const $input_label__OR__first = /*@__PURE__*/ _or(9, ($scope) => _text($scope["#text/0"], $scope.first + $scope.input_label), "__tests__/template.marko_0_input_label#6_first#8/setup");
const $first = _fill_let_resume("__tests__/template.marko_0_first#8/fill", "first/8", $input_label__OR__first);
const $input_name = /*@__PURE__*/ _const("input_name", ($scope) => $first($scope, (() => $scope.input_name.toUpperCase())()));
const $input_label__OR__format = /*@__PURE__*/ _or(11, ($scope) => _text($scope["#text/1"], $scope.format($scope.input_label)), "__tests__/template.marko_0_input_label#6_format#10/setup");
const $format2 = _fill_let_resume("__tests__/template.marko_0_format#10/fill", "format/10", $input_label__OR__format);
const $input_prefix = /*@__PURE__*/ _const("input_prefix", ($scope) => $format2($scope, $format($scope)));
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$input_label__OR__first($scope);
	$input_label__OR__format($scope);
});
const $input = ($scope, input) => {
	$input_name($scope, input.name);
	$input_prefix($scope, input.prefix);
	$input_label($scope, input.label);
};
const $format = ($scope) => (value) => $scope.input_prefix + value;
_resumed["__tests__/template.marko_0/format"] = $format;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
