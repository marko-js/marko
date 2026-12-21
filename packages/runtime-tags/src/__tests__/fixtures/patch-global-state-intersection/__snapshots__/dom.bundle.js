// template.marko
const $count = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, /* @__PURE__ */ _fill_global("a1", /*@__PURE__*/ _global_or(3, ($scope) => _text($scope.a, $scope.$.brand + " #" + $scope.c)), "brand")));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.c + 1);
}));
