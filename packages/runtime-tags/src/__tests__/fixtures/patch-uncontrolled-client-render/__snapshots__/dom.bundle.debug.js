// template.marko
const $template = "<button>more</button><input>";
const $walks = " b b";
const $input_q__OR__n = /*@__PURE__*/ _or(6, ($scope) => _attr_input_value_default($scope, "#input/1", $scope.input_q + $scope.n), "__tests__/template.marko_0_input_q#4_n#5/setup");
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#5/fill", "n/5", $input_q__OR__n);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $input_q = /*@__PURE__*/ _const("input_q", $input_q__OR__n);
const $input = ($scope, input) => $input_q($scope, input.q);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
