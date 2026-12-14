// template.marko
const $placeholder_content__id = /*@__PURE__*/ _closure_get(9, ($scope) => _text($scope.a, $scope._.d), "a0", 0, "a6", 1);
const $placeholder_content = _content$1("a4", "loading <!>", "b%", $placeholder_content__id);
const $await_content__count = /*@__PURE__*/ _closure_get(8, ($scope) => _text($scope.c, $scope._._._.g), "a2", ($scope) => $scope._._._);
const $count = /*@__PURE__*/ _fill_let("a12", 6, /* @__PURE__ */ _closure($await_content__count));
const $setup__script = _script("a11", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
