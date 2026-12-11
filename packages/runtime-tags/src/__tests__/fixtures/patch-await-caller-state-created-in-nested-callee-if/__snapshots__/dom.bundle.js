// tags/show-await.marko
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("b3", " ", " ", 0, $catch_content__$params);
const $try_content__m = /*@__PURE__*/ _fill_let("b2", 2, ($scope) => _text($scope.b, $scope.c));
const $try_content__x = /*@__PURE__*/ _closure_get(6, ($scope) => $try_content__m($scope, $scope._.c), "b1");
const $try_content__setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$try_content__m($scope, $scope.c + "!");
}));
const $await_content__$params = /* @__PURE__ */ _const(2, /* @__PURE__ */ _closure($try_content__x));
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $if_content__input_promise = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__await_promise($scope, $scope._.e), "b4");
const $input_promise$1 = /*@__PURE__*/ _const(4, $if_content__input_promise);

// tags/show-outer.marko
const $input_promise = ($scope, input_promise) => $input_promise$1($scope.a, input_promise);

// template.marko
const $p = _fill_let("a0", 5, ($scope) => $input_promise($scope.a, $scope.f));
