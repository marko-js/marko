// template.marko
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $placeholder_content = _content("a3", "<i>placeholder</i>");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get(7, ($scope) => $try_content__await_promise($scope, $scope._.d), 0, "a2");
const $value = /*@__PURE__*/ _let(3, /* @__PURE__ */ _closure($try_content__value));
const $load__script = _script("a4", ($scope) => _on($scope.b, "click", $scope.f));
const $load = _action(/*@__PURE__*/ _let(5, ($scope) => {
	$load_pending($scope, $scope.f?.pending);
	$load__script($scope);
}), 5, ($scope) => $scope.e, ($_) => $load_pending, "a1");
const $load_pending = /*@__PURE__*/ _const(6, ($scope) => _text($scope.a, $scope.g ? "pending" : "idle"));
const $loadFn2 = ($scope) => function() {
	return $value($scope, new Promise((resolve) => {
		globalThis.settle = resolve;
	}));
};
_resumed.a0 = $loadFn2;
