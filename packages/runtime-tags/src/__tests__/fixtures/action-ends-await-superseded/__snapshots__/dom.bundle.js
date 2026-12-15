// template.marko
const $await_content__$params = ($scope, b) => _text($scope.a, b);
const $placeholder_content = _content("a3", "<i>loading</i>");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__books = /*@__PURE__*/ _closure_get(9, ($scope) => $try_content__await_promise($scope, $scope._.e), 0, "a2");
const $books = /*@__PURE__*/ _let(4, /* @__PURE__ */ _closure($try_content__books));
const $pattern2 = _action(/*@__PURE__*/ _let(6, ($scope) => {
	$load($scope, $scope.g[0]);
	$pending($scope, $scope.g[1]);
}), "a1", ($scope) => $scope.f, 1);
const $setup__script = _script("a4", ($scope) => _on($scope.c, "click", function() {
	$books($scope, Promise.resolve("cached"));
}));
const $load__script = _script("a5", ($scope) => _on($scope.b, "click", $scope.h));
const $load = /*@__PURE__*/ _const(7, $load__script);
const $pending = /*@__PURE__*/ _const(8, ($scope) => _text($scope.a, $scope.i ? "pending" : "idle"));
const $loadFn2 = ($scope) => function() {
	$books($scope, new Promise((resolve) => globalThis.settleLoad = resolve));
};
_resumed.a0 = $loadFn2;
