// template.marko
const $for_content__input_suffix__OR__count = /*@__PURE__*/ _or_setup("a11", 1, ($scope) => _text($scope.a, $scope.M + ":" + $scope._._._.h + "@" + $scope._._._.i));
const $for_content__count = /*@__PURE__*/ _closure_get_setup("a3", 12, $for_content__input_suffix__OR__count, ($scope) => $scope._._._);
const $count = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(8, /* @__PURE__ */ _closure($for_content__count)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.i + 1);
}));
