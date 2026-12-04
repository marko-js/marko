// tags/child.marko
const $n = /*@__PURE__*/ _let(1, ($scope) => _return($scope, $scope.b ? Promise.resolve($scope.b) : Promise.reject(/* @__PURE__ */ new Error("fail"))));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.b + 1);
}));

// template.marko
const $await_content__x__script = _script("a1", ($scope) => console.log("await", $scope.c));
const $await_content__$params = /* @__PURE__ */ _const(2, ($scope) => {
	_text($scope.a, $scope.c);
	$await_content__x__script($scope);
});
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content("a2", "caught <!>", "b%", 0, $catch_content__$params);
const $try_content__v = _var_resume("a0", /* @__PURE__ */ _await_promise(2, $await_content__$params));
