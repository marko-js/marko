// template.marko
const $count = /*@__PURE__*/ _fill_let("a3", 3, /* @__PURE__ */ _fill_global("a1", ($scope) => _text($scope.b, $scope.d + $scope.$.brand), 4, "brand"));
const $setup__$global = _fill_global_script("a0", ($scope) => $scope.c.textContent = JSON.stringify($scope.$), "");
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.d + 1);
}));
