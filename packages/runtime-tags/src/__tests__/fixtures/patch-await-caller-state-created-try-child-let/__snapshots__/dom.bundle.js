// tags/child-let.marko
const $m = /*@__PURE__*/ _fill_let("b1", 5, ($scope) => _text($scope.b, $scope.f));
const $input_value = $m;
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$m($scope, $scope.f + "!");
}));

// tags/show-await.marko
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("c1", " ", " ", 0, $catch_content__$params);
const $try_content__x = /*@__PURE__*/ _closure_get(3, ($scope) => $input_value($scope.a, $scope._.c), "c0");
const $await_content__$params = /* @__PURE__ */ _const(2, /* @__PURE__ */ _closure($try_content__x));
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_promise($scope.a, $scope._.f), "a2");
const $p = _fill_let("a1", 5, $if_content__p);
