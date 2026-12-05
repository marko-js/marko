// template.marko
const $result = /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c));
const $pattern3 = _action(/*@__PURE__*/ _let(4, ($scope) => $double($scope, $scope.e[0])), ($scope) => $scope.d, 0, "a1");
const $pattern4 = _action(/*@__PURE__*/ _let(6, ($scope) => $busy($scope, $scope.g[0])), 0, 0, "a2");
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$result($scope, $scope.f(4) + ($scope.h() ?? 1));
}));
const $double = /*@__PURE__*/ _const(5);
const $busy = /*@__PURE__*/ _const(7);
function $doubleFn2(x) {
	return x * 2;
}
_resumed.a0 = $doubleFn2;
