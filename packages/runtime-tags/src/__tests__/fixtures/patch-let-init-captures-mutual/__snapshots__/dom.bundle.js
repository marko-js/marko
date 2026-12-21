// template.marko
const $b_getter = _hoist_resume("a0", 3);
const $b2 = _let(3);
const $a2 = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(2, ($scope) => {
	_text($scope.b, typeof $scope.c);
	$b2($scope, $b($scope));
}));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$a2($scope, $scope.d);
}));
const $b = ($scope) => () => $scope.c;
const $a = ($scope) => () => $b_getter($scope);
_resumed.a2 = $b;
_resumed.a1 = $a;
