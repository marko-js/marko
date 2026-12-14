// template.marko
const $for_content2__input_suffix__OR__count = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope.M + ":" + $scope._._.h + "@" + $scope._._.i), "a1");
const $for_content2__count = /*@__PURE__*/ _closure_get(10, $for_content2__input_suffix__OR__count, "a2", ($scope) => $scope._._);
const $count = /*@__PURE__*/ _fill_let("a7", 8, /* @__PURE__ */ _closure($for_content2__count));
const $setup__script = _script("a5", ($scope) => _on($scope.c, "click", function() {
	$count($scope, +$scope.i + 1);
}));
