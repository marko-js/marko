// tags/shows-value.marko
const $await_content__count__OR__value = /*@__PURE__*/ _or(3, ($scope) => _text($scope.a, $scope._.f + $scope.c), "b0");
const $await_content__count = /*@__PURE__*/ _closure_get(6, $await_content__count__OR__value, "b1");
const $count = /*@__PURE__*/ _fill_let("b3", 5, /* @__PURE__ */ _closure($await_content__count));
const $setup__script = _script("b2", ($scope) => _on($scope.a, "click", function() {
	$count($scope, 5);
}));
