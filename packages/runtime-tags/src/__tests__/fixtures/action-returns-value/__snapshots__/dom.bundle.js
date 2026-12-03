// template.marko
const $result = /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c));
const $double = _action(/*@__PURE__*/ _let(4, ($scope) => {}), 4, ($scope) => $scope.d, 0, "a1");
const $busy = _action(/*@__PURE__*/ _let(5, ($scope) => {}), 5, 0, 0, "a2");
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$result($scope, $scope.e(4) + ($scope.f() ?? 1));
}));
function $doubleFn2(x) {
	return x * 2;
}
_resumed.a0 = $doubleFn2;
