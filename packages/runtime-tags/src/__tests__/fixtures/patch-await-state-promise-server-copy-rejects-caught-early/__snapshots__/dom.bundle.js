// template.marko
const $catch_content2 = _content$1("a5", "<i>server caught</i>");
const $catch_content = _content$1("a4", "<em>caught</em>");
const $await_content__$params = ($scope, x) => _text($scope.a, x);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__p = /*@__PURE__*/ _closure_get_setup("a1", 11, ($scope) => $try_content__await_promise($scope, $scope._.i));
const $p = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(8, /* @__PURE__ */ _closure($try_content__p)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, rejectAfter(/* @__PURE__ */ new Error("client")));
}));
