// template.marko
const $placeholder_content__id = /*@__PURE__*/ _closure_get_setup("a6", 9, ($scope) => _text($scope.a, $scope._.d), 0, "a12", 1);
const $placeholder_content = _content$1("a5", "loading <!>", "b%", $placeholder_content__id);
const $await_content__count = /*@__PURE__*/ _closure_get_setup("a3", 8, ($scope) => _text($scope.c, $scope._._._.g), ($scope) => $scope._._._);
const $count = /*@__PURE__*/ _fill("a7", /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($await_content__count)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
