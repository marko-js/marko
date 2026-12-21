// tags/child.marko
const $Pick_content__$temp2_calc = /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c));
const $for_content__sum = /*@__PURE__*/ _const(8);
const $for_content__a__OR__$temp_b__OR__n = /*@__PURE__*/ _or_setup("b9", 7, ($scope) => $for_content__sum($scope, $sum($scope)), 2);
const $for_content__n = /*@__PURE__*/ _fill("b8", /*@__PURE__*/ _let(6, ($scope) => {
	_text($scope.b, $scope.g);
	$for_content__a__OR__$temp_b__OR__n($scope);
}));
const $for_content__setup__script = _script("b4", ($scope) => _on($scope.a, "click", function() {
	$for_content__n($scope, +$scope.g + 1);
	console.log($scope.i());
}));
const $s = /*@__PURE__*/ _fill("b6", /*@__PURE__*/ _let(8, ($scope) => $Pick_content__$temp2_calc($scope.b, $calc($scope))));
const $setup__script = _script("b3", ($scope) => _on($scope.d, "click", function() {
	$s($scope, +$scope.i + 1);
	console.log($scope.j());
}));
const $v = _var_resume("b2", /*@__PURE__*/ _const(9));
const $sum = ($scope) => () => $scope.e + $scope.f + $scope.g;
const $calc = ($scope) => function() {
	return $scope.i + typeof $scope.j;
};
_resumed.b0 = $sum;
_resumed.b1 = $calc;
