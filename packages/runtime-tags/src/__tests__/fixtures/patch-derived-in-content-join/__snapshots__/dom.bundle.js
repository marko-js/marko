// template.marko
const $wrapper_content__count__OR__label = /*@__PURE__*/ _or(2, ($scope) => _text($scope.a, $scope.b + $scope._.f), "a1");
const $wrapper_content__count = /*@__PURE__*/ _closure_get(7, $wrapper_content__count__OR__label, "a2");
const $count = /*@__PURE__*/ _fill_let("a5", 5, /* @__PURE__ */ _closure($wrapper_content__count));
const $setup__script = _script("a4", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.f + 1);
}));
