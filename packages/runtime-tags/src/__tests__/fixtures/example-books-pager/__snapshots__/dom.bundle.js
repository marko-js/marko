// template.marko
const $next__script = _script("a2", ($scope) => _on($scope.a, "click", $scope.j));
const $next = _action(/*@__PURE__*/ _let(9, ($scope) => {
	$next_pending($scope, $scope.j?.pending);
	$next__script($scope);
}), 9, ($scope) => $scope.i, ($_) => $next_pending, "a1");
const $nextFn3 = /*@__PURE__*/ _const(8, ($scope) => $next($scope, $scope.i));
const $page = /*@__PURE__*/ _draft(6, ($scope) => {
	_attr($scope.a, "href", `?page=${$scope.g + 1}`);
	_text($scope.c, $scope.g);
	$nextFn3($scope, $nextFn2($scope));
});
const $next_pending = /*@__PURE__*/ _const(10, ($scope) => _attr_class_item($scope.b, "pending", $scope.k));
const $nextFn2 = ($scope) => function() {
	$page($scope, $scope.g + 1);
};
_resumed.a0 = $nextFn2;
