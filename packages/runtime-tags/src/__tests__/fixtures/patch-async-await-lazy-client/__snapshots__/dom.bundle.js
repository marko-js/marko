// template.marko
const $await_content__$params = ($scope, value) => _text($scope.a, value);
const $placeholder_content = _content$1("a2", "loading");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__n = /*@__PURE__*/ _closure_get_setup("a1", 7, ($scope) => $try_content__await_promise($scope, resolveAfter("v" + $scope._.g, $scope._.g)));
const $n = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($try_content__n)));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$n($scope, +$scope.g + 1);
}));
