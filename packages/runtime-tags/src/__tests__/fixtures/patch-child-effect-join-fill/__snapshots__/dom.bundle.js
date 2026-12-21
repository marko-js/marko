// tags/child.marko
const $input_a__OR__input_b = /*@__PURE__*/ _or_setup("b1", 6, ($scope) => _text($scope.a, $scope.e + $scope.f));
const $input_a__script = _script_patch(_filled_id("b0 e"), ($scope) => $scope.b.textContent = "s:" + $scope.e);
const $input_b = /*@__PURE__*/ _const(5, $input_a__OR__input_b);

// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_b($scope.a, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.f + 1);
}));
