// template.marko
const $placeholder_content = _content$1("a3", "loading");
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__n = /*@__PURE__*/ _closure_get_setup("a1", 8, ($scope) => $try_content__await_promise($scope, Promise.resolve($scope._._.g)), ($scope) => $scope._._);
const $n = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($try_content__n)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
