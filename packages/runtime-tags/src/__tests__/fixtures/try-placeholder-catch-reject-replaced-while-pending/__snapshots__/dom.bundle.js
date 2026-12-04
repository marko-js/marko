// template.marko
const $await_content__x__script = _script("a0", ($scope) => console.log("await", $scope.c));
const $await_content__$params = /* @__PURE__ */ _const(2, ($scope) => {
	_text($scope.a, $scope.c);
	$await_content__x__script($scope);
});
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content("a3", "caught <!>", "b%", 0, $catch_content__$params);
const $placeholder_content = _content("a2", "loading");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__n = /*@__PURE__*/ _closure_get(3, ($scope) => $try_content__await_promise($scope, $scope._.c ? Promise.resolve($scope._.c) : Promise.reject(/* @__PURE__ */ new Error("fail"))), 0, "a1");
const $n = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content__n));
const $setup__script = _script("a4", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.c + 1);
}));
