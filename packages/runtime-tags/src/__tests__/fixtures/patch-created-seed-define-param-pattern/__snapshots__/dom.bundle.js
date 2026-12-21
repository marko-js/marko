// tags/child.marko
const $A_content__calc = /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c));
const $s = /*@__PURE__*/ _fill("b4", /*@__PURE__*/ _let(7, ($scope) => $A_content__calc($scope.a, $calc($scope))));
const $setup__script = _script("b2", ($scope) => _on($scope.c, "click", function() {
	$s($scope, +$scope.h + 1);
	console.log($scope.i());
}));
const $v = _var_resume("b1", /*@__PURE__*/ _const(8));
const $calc = ($scope) => function() {
	return $scope.h + typeof $scope.i;
};
_resumed.b0 = $calc;
