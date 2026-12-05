// template.marko
const $pattern2 = _action(/*@__PURE__*/ _let(9, ($scope) => {
	$next($scope, $scope.j[0]);
	$pending($scope, $scope.j[1]);
}), ($scope) => $scope.i, 1, "a1");
const $nextFn3 = /*@__PURE__*/ _const(8, ($scope) => $pattern2($scope, $scope.i));
const $page = /*@__PURE__*/ _draft(6, ($scope) => {
	_attr($scope.a, "href", `?page=${$scope.g + 1}`);
	_text($scope.c, $scope.g);
	$nextFn3($scope, $nextFn2($scope));
});
const $next__script = _script("a2", ($scope) => _on($scope.a, "click", $scope.k));
const $next = /*@__PURE__*/ _const(10, $next__script);
const $pending = /*@__PURE__*/ _const(11, ($scope) => _attr_class_item($scope.b, "pending", $scope.l));
const $nextFn2 = ($scope) => function() {
	$page($scope, $scope.g + 1);
};
_resumed.a0 = $nextFn2;
