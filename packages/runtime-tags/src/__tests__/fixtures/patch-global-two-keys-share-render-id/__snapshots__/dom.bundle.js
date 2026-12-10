// template.marko
const $n = /*@__PURE__*/ _fill_let("a2", 3, /* @__PURE__ */ _fill_global("a0", ($scope) => {
	_text($scope.b, $scope.d + $scope.$.a + $scope.$.b);
	_text($scope.c, $scope.$.b + $scope.d + $scope.$.a);
}, 4, "a", "b"));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.d + 1);
}));
