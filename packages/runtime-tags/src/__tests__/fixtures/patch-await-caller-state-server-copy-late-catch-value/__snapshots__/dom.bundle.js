// tags/show-await.marko
const $catch_content__x = /*@__PURE__*/ _closure_get_setup("b2", 6, ($scope) => _text($scope.a, $scope._.d), 0, "b5", 0);
const $catch_content = _content$1("b1", "<em> </em>", "D ", $catch_content__x);
const $await_content__x__closure = /*@__PURE__*/ _closure($catch_content__x);
const $await_content__$params = /* @__PURE__ */ _const(3, ($scope) => {
	_text($scope.b, $scope.d);
	$await_content__x__closure($scope);
});
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_promise($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
