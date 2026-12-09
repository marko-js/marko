// template.marko
const $b_getter = _hoist_resume("a2", 10);
const $setup__script = _script("a4", ($scope) => _on($scope.e, "click", function() {
	console.log($scope.j(), $scope.k());
}));
const $calc2 = ($scope) => function() {
	return typeof $scope.j;
};
const $calc = ($scope) => function() {
	return typeof $b_getter($scope);
};
_resumed.a1 = $calc2;
_resumed.a0 = $calc;
