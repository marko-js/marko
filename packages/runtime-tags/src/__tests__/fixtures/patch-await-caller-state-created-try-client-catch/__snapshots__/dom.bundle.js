// tags/show-await.marko
function clientOnly() {
	throw new Error("client only");
}
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("b2", "<i>caught <!></i>", "Db%", 0, $catch_content__$params);
const $try_content__n = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, typeof document === "object" && $scope._.g ? clientOnly() : "ok"), "b1");
const $try_content__setup__script = _script("b0", ($scope) => $scope._.c.textContent += "mounted");
const $await_content__n = /*@__PURE__*/ _fill_let("b4", 6, /* @__PURE__ */ _closure($try_content__n));
const $await_content__setup__script = _script("b3", ($scope) => _on($scope.a, "click", function() {
	$await_content__n($scope, +$scope.g + 1);
}));
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_promise($scope.a, $scope._.f), "a2");
const $p = _fill_let("a1", 5, $if_content__p);
