// template.marko
const $template = "<span class=s>x</span>";
const $walks = " b";
const $setup = ($_) => {};
const $input_a__OR__input_b = /*@__PURE__*/ _or(5, ($scope) => _attr_class_items($scope["#span/0"], {
	a: $scope.input_a,
	b: $scope.input_b
}), "__tests__/template.marko_0_input_a#3_input_b#4/setup");
const $input_a = /*@__PURE__*/ _const("input_a", $input_a__OR__input_b);
const $input_b = /*@__PURE__*/ _const("input_b", $input_a__OR__input_b);
const $input = ($scope, input) => {
	$input_a($scope, input.a);
	$input_b($scope, input.b);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
