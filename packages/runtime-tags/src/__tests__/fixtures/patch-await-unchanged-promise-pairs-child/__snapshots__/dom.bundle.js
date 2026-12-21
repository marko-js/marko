// tags/shows-value.marko
const $await_content__count__OR__value = /*@__PURE__*/ _or_setup("b4", 3, ($scope) => _text($scope.a, $scope._.f + $scope.c));
const $await_content__count = /*@__PURE__*/ _closure_get_setup("b1", 6, $await_content__count__OR__value);
const $count = /*@__PURE__*/ _fill("b2", /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($await_content__count)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, 5);
}));
