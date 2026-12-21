// template.marko
const $count = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(3, /* @__PURE__ */ _fill_global("a2", /*@__PURE__*/ _global_or(4, ($scope) => _text($scope.b, $scope.d + $scope.$.brand)), "brand")));
const $setup__$global = _fill_global("a0", _script_patch("a0", ($scope) => $scope.c.textContent = JSON.stringify($scope.$)), "");
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.d + 1);
}));
