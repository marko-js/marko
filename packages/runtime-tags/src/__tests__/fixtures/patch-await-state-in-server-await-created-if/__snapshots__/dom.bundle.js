// template.marko
const $await_content2__$params = ($scope, x) => _text($scope.b, x);
const $await_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $await_content__n = /*@__PURE__*/ _closure_get(8, ($scope) => $await_content__await_promise($scope, Promise.resolve($scope._._.g)), "a1", ($scope) => $scope._._);
const $n = /*@__PURE__*/ _fill_let("a7", 6, /* @__PURE__ */ _closure($await_content__n));
const $setup__script = _script("a6", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
