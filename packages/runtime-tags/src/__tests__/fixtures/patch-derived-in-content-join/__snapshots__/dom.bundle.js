// template.marko
const $wrapper_content__count__OR__label = /*@__PURE__*/ _or_setup("a5", 2, ($scope) => _text($scope.a, $scope.b + $scope._.f));
const $wrapper_content__count = /*@__PURE__*/ _closure_get_setup("a3", 7, $wrapper_content__count__OR__label);
const $count = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($wrapper_content__count)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.f + 1);
}));
