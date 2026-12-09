// template.marko
const $await_content__count__OR__value = /*@__PURE__*/ _or(3, ($scope) => _text($scope.a, $scope._.c + $scope.c), "a5");
const $await_content__count = /*@__PURE__*/ _closure_get(3, $await_content__count__OR__value, "a0");
const $if_content__count = /*@__PURE__*/ _fill_let("a2", 2, /* @__PURE__ */ _closure($await_content__count));
const $if_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$if_content__count($scope, 5);
}));
