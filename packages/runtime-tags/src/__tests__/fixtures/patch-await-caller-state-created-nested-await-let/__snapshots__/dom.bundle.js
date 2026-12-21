// tags/show-await.marko
const $await_content2__n = /*@__PURE__*/ _fill("b5", /*@__PURE__*/ _let(6, ($scope) => _text($scope.c, $scope.g)));
const $await_content2__x = /*@__PURE__*/ _closure_get_setup("b1", 3, ($scope) => $await_content2__n($scope, $scope._.c));
const $await_content2__setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$await_content2__m($scope, $scope.f + "!");
	$await_content2__n($scope, $scope.g + "?");
}));
const $await_content2__m = /*@__PURE__*/ _fill("b4", /*@__PURE__*/ _let(5, ($scope) => _text($scope.b, $scope.f)));
const $await_content2__$params = ($scope, y) => $await_content2__m($scope, y);
const $await_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $await_content__x__closure = /*@__PURE__*/ _closure($await_content2__x);
const $await_content__$params = /* @__PURE__ */ _const(2, ($scope) => {
	$await_content__await_promise($scope, Promise.resolve($scope.c + "!"));
	$await_content__x__closure($scope);
});
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _register("a2", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_promise($scope.a, $scope._.f)));
const $p = _fill("a0", /*@__PURE__*/ _let(5, $if_content__p));
