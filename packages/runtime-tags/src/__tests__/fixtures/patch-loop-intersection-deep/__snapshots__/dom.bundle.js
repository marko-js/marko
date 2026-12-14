// template.marko
const $for_content__input_suffix__OR__count = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope.M + ":" + $scope._._.g + "@" + $scope._._.h), "a1");
const $for_content__count = /*@__PURE__*/ _closure_get(10, $for_content__input_suffix__OR__count, "a2", ($scope) => $scope._._);
const $count = /*@__PURE__*/ _fill_let("a8", 7, /* @__PURE__ */ _closure($for_content__count));
const $setup__script = _script("a6", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.h + 1);
}));
