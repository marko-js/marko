// tags/panel.marko
const $input_color = /*@__PURE__*/ _const(6, ($scope) => _style_rule_item($scope.a, "--M_b", $scope.g));
const $input_html = ($scope, input_html) => _html($scope, input_html, "c");
const $input_note = /*@__PURE__*/ _const(9, ($scope) => _text($scope.d, $scope.j));

// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => {
	$input_html($scope.a, `<b>${$scope.f}</b>`);
	$input_color($scope.a, $scope.f ? "red" : "blue");
	$input_note($scope.a, `n${$scope.f}`);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.f + 1);
}));
