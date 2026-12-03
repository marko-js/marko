// template.marko
const $go__script = _script("a2", ($scope) => {
	_on($scope.b, "click", $scope.l);
	_on($scope.c, "click", $scope.l);
	_on($scope.d, "keydown", $scope.l);
	_on($scope.e, "click", $scope.l);
	_on($scope.f, "click", $scope.l);
	_on($scope.g, "click", $scope.l);
	_on($scope.h, "click", $scope.l);
	_on($scope.j, "submit", $scope.l);
	_on($scope.k, "click", $scope.l);
});
const $go = _action(/*@__PURE__*/ _let(11, ($scope) => {
	$go_pending($scope, $scope.l?.pending);
	$go__script($scope);
}), 11, 0, ($_) => $go_pending, "a0");
const $go_pending = /*@__PURE__*/ _const(12, ($scope) => _text($scope.a, $scope.m ? "pending" : "idle"));
const $setup__script = _script("a1", ($scope) => _on($scope.i, "click", function(ev) {
	ev.preventDefault();
	$scope.l();
}));
