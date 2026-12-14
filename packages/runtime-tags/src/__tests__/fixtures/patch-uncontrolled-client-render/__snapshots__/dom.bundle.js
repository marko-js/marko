// template.marko
const $input_q__OR__n = /*@__PURE__*/ _or(6, ($scope) => _attr_input_value_default($scope, "b", $scope.e + $scope.f), "a1");
const $n = /*@__PURE__*/ _fill_let("a2", 5, $input_q__OR__n);
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.f + 1);
}));
