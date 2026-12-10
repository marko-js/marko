// template.marko
const $Row_content__a__OR__b__script = _script("a1", ($scope) => document.getElementById("log").textContent = String($scope.d + $scope.e));
const $Row_content__a__OR__b = /*@__PURE__*/ _or(5, ($scope) => {
	_text($scope.a, $scope.d + $scope.e);
	$Row_content__a__OR__b__script($scope);
});
const $Row_content__a = /*@__PURE__*/ _const(3, $Row_content__a__OR__b);
const $Row_content__b = /*@__PURE__*/ _const(4, $Row_content__a__OR__b);
const $input_x__OR__n = /*@__PURE__*/ _or(7, ($scope) => $Row_content__a($scope.a, $scope.g + $scope.e), "a3");
const $input_y__OR__n = /*@__PURE__*/ _or(8, ($scope) => $Row_content__b($scope.a, $scope.g + $scope.f), "a4");
const $n = /*@__PURE__*/ _fill_let("a5", 6, ($scope) => {
	$input_x__OR__n($scope);
	$input_y__OR__n($scope);
});
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.g + 1);
}));
