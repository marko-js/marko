// template.marko
const $pattern2 = _action(_let(10, ($scope) => {
	$next($scope, $scope.k[0]);
	$pending($scope, $scope.k[1]);
}), "a1", ($scope) => $scope.j, 1);
const $nextFn3 = /*@__PURE__*/ _const(9, ($scope) => $pattern2($scope, $scope.j));
const $page = /*@__PURE__*/ _fill_draft("a5", 7, ($scope) => {
	_text($scope.c, $scope.h);
	$nextFn3($scope, $nextFn2($scope));
});
const $next__script = _script("a4", ($scope) => _on($scope.a, "click", $scope.l));
const $next = /*@__PURE__*/ _const(11, $next__script);
const $pending = /*@__PURE__*/ _const(12, ($scope) => _text($scope.b, $scope.m ? "loading" : "ready"));
const $nextFn2 = ($scope) => function() {
	$page($scope, +$scope.h + 1);
};
_resumed.a0 = $nextFn2;
