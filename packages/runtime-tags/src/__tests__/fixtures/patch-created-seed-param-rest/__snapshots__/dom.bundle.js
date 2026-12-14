// tags/child.marko
const $Pick_content__$temp2_calc = /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c));
const $for_content__sum = /*@__PURE__*/ _const(8);
const $for_content__a__OR__$temp_b__OR__n = /*@__PURE__*/ _or(7, ($scope) => $for_content__sum($scope, $sum($scope)), "b9", 2);
const $for_content__n = /*@__PURE__*/ _fill_let("b3", 6, ($scope) => {
	_text($scope.b, $scope.g);
	$for_content__a__OR__$temp_b__OR__n($scope);
});
const $for_content__setup__script = _script("b2", ($scope) => _on($scope.a, "click", function() {
	$for_content__n($scope, +$scope.g + 1);
	console.log($scope.i());
}));
const $s = /*@__PURE__*/ _fill_let("b8", 8, ($scope) => $Pick_content__$temp2_calc($scope.b, $calc($scope)));
const $setup__script = _script("b7", ($scope) => _on($scope.d, "click", function() {
	$s($scope, +$scope.i + 1);
	console.log($scope.j());
}));
const $v = _var_resume("b6", /*@__PURE__*/ _const(9));
const $sum = ($scope) => () => $scope.e + $scope.f + $scope.g;
const $calc = ($scope) => function() {
	return $scope.i + typeof $scope.j;
};
_resumed.b0 = $sum;
_resumed.b1 = $calc;
