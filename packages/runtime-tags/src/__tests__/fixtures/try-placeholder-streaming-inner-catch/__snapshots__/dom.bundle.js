// template.marko
const $await_content__$params = ($scope, text) => _text($scope.a, text);
const $catch_content__$params = ($scope, error) => _text($scope.a, error?.message);
const $catch_content = _content("a1", "caught <!>", "b%", 0, $catch_content__$params);
const $placeholder_content = _content("a2", "loading");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content2__value = /*@__PURE__*/ _closure_get(3, ($scope) => $try_content2__await_promise($scope, $scope._._.c), ($scope) => $scope._._, "a0");
const $value = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content2__value));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$value($scope, rejectAfter(/* @__PURE__ */ new Error("client"), 2));
}));
