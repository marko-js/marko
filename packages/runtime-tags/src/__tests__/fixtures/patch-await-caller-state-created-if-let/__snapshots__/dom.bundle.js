// tags/show-await.marko
const $if_content__m = /*@__PURE__*/ _fill("b4", /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c)));
const $if_content__x = /*@__PURE__*/ _register("b5", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__m($scope, $scope._.c)));
const $if_content__setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$if_content__m($scope, $scope.c + "!");
}));
const $await_content__$params = /* @__PURE__ */ _const(2, $if_content__x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_promise($scope.a, $scope._.g)));
const $p = _fill("a0", /*@__PURE__*/ _let(6, $if_content__p));
