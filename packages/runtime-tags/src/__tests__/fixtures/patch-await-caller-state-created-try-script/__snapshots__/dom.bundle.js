// tags/show-await.marko
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("b4", " ", " ", 0, $catch_content__$params);
const $try_content__m__script = _script("b0", ($scope) => $scope.a.textContent = (parseInt($scope.a.textContent) || 0) + 1 + " " + $scope.d);
const $try_content__m = /*@__PURE__*/ _fill_let("b3", 3, ($scope) => {
	_text($scope.c, $scope.d);
	$try_content__m__script($scope);
});
const $try_content__x = /*@__PURE__*/ _closure_get(3, ($scope) => $try_content__m($scope, $scope._.c), "b2");
const $try_content__setup__script = _script("b1", ($scope) => _on($scope.b, "click", function() {
	$try_content__m($scope, $scope.d + "!");
}));
const $await_content__$params = /* @__PURE__ */ _const(2, /* @__PURE__ */ _closure($try_content__x));
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_promise($scope.a, $scope._.f), "a2");
const $p = _fill_let("a1", 5, $if_content__p);
