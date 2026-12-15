// template.marko
const $d = /*@__PURE__*/ _draft(3, ($scope) => _text($scope.a, $scope.d));
const $pattern3 = _action(/*@__PURE__*/ _let(6, ($scope) => $wait($scope, $scope.g[0])), "a2", ($scope) => $scope.f);
const $pattern4 = _action(/*@__PURE__*/ _let(9, ($scope) => $stay($scope, $scope.j[0])), "a3", ($scope) => $scope.i);
const $wait__script = _script("a5", ($scope) => _on($scope.b, "click", $scope.h));
const $wait = /*@__PURE__*/ _const(7, $wait__script);
const $stay__script = _script("a4", ($scope) => _on($scope.c, "click", $scope.k));
const $stay = /*@__PURE__*/ _const(10, $stay__script);
const $waitFn2 = ($scope) => function() {
	$d($scope, "waiting");
	return new Promise((resolve) => globalThis.settle = resolve);
};
const $stayFn2 = ($scope) => function() {
	$d($scope, "staying");
};
_resumed.a0 = $waitFn2;
_resumed.a1 = $stayFn2;
