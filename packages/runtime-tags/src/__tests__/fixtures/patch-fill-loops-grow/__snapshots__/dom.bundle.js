// template.marko
const $for_content2__input_suffix__OR__count = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope.M + ":" + $scope._._.f + "@" + $scope._._.g), "a1");
const $for_content2__count = /*@__PURE__*/ _closure_get(8, $for_content2__input_suffix__OR__count, "a2", ($scope) => $scope._._);
const $count = /*@__PURE__*/ _fill_let("a7", 6, /* @__PURE__ */ _closure($for_content2__count));
const $setup__script = _script("a5", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
