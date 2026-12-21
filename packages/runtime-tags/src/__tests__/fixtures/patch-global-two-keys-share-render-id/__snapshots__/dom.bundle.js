// template.marko
const $n = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(3, /* @__PURE__ */ _fill_global("a1", /*@__PURE__*/ _global_or(4, ($scope) => {
	_text($scope.b, $scope.d + $scope.$.a + $scope.$.b);
	_text($scope.c, $scope.$.b + $scope.d + $scope.$.a);
}), "a", "b")));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.d + 1);
}));
