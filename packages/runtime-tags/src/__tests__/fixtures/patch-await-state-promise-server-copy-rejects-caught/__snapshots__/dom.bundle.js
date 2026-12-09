// template.marko
const $catch_content = _content$1("a2", "<em>caught</em>");
const $await_content__$params = ($scope, x) => _text($scope.a, x);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__p = /*@__PURE__*/ _closure_get(9, ($scope) => $try_content__await_promise($scope, $scope._.h), "a1");
const $p = /*@__PURE__*/ _fill_let("a4", 7, /* @__PURE__ */ _closure($try_content__p));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$p($scope, rejectAfter(/* @__PURE__ */ new Error("client")));
}));
