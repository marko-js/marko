// tags/show-await.marko
const $placeholder_content = _content$1("b2", "<em>loading</em>");
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get(5, ($scope) => $try_content__await_promise($scope, $scope._.d), "b1");
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const(3, $input_promise__closure);

// template.marko
const $p = /*@__PURE__*/ _fill_let("a1", 6, ($scope) => $input_promise($scope.b, $scope.g));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("client"));
}));
