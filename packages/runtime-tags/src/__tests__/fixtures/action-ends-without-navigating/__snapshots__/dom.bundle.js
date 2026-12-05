// template.marko
const $pattern2 = _action(/*@__PURE__*/ _let(11, ($scope) => {
	$go($scope, $scope.l[0]);
	$pending($scope, $scope.l[1]);
}), 0, 1, "a0");
const $go__script = _script("a2", ($scope) => {
	_on($scope.b, "click", $scope.m);
	_on($scope.c, "click", $scope.m);
	_on($scope.d, "keydown", $scope.m);
	_on($scope.e, "click", $scope.m);
	_on($scope.f, "click", $scope.m);
	_on($scope.g, "click", $scope.m);
	_on($scope.h, "click", $scope.m);
	_on($scope.j, "submit", $scope.m);
	_on($scope.k, "click", $scope.m);
});
const $go = /*@__PURE__*/ _const(12, $go__script);
const $pending = /*@__PURE__*/ _const(13, ($scope) => _text($scope.a, $scope.n ? "pending" : "idle"));
const $setup__script = _script("a1", ($scope) => _on($scope.i, "click", function(ev) {
	ev.preventDefault();
	$scope.m();
}));
