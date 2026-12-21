// template.marko
const $template = "<p><!> <!></p>";
const $walks = "D%c%l";
const $setup = ($_) => {};
const $input_label__OR__first = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+first#3", 9, ($scope) => _text($scope["#text/0"], $scope.first + $scope.input_label));
const $first = _fill_resume("__tests__/template.marko/fill/first#1", /*@__PURE__*/ _fill_let("first/8", $input_label__OR__first));
const $input_name = /*@__PURE__*/ _const("input_name", ($scope) => $first($scope, (() => $scope.input_name.toUpperCase())()));
const $input_label__OR__format = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+format#4", 11, ($scope) => _text($scope["#text/1"], $scope.format($scope.input_label)));
const $format2 = _fill_resume("__tests__/template.marko/fill/format#2", /*@__PURE__*/ _fill_let("format/10", $input_label__OR__format));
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
_resumed["__tests__/template.marko/fn/$format#0"] = $format;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
