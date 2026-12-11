// tags/show-await.marko
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("b4", " ", " ", 0, $catch_content__$params);
const $try_content__setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$try_content__m($scope, $scope.c + "!");
}));
const $try_content__m = /*@__PURE__*/ _fill_let("b3", 2, ($scope) => _text($scope.b, $scope.c));
const $try_content__x = /*@__PURE__*/ _closure_get(6, ($scope) => $try_content__m($scope, $scope._.c), "b2");
const $await_content__$params = /* @__PURE__ */ _const(2, /* @__PURE__ */ _closure($try_content__x));
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $for_content__p = /*@__PURE__*/ _for_closure(0, ($scope) => $input_promise($scope.a, $scope._.f), "a2", 6);
const $p = _fill_let("a1", 5, $for_content__p);
