// template.marko
const $open = /*@__PURE__*/ _let(3, ($scope) => {
	_attr_class($scope.a, $scope.d ? "light" : "dark");
	_attr_style($scope.a, $scope.d ? "color:red" : "color:blue");
});
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.d);
}));
