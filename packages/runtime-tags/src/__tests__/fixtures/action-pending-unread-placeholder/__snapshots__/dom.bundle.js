// template.marko
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $placeholder_content = _content("a3", "<i>placeholder</i>");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get(6, ($scope) => $try_content__await_promise($scope, $scope._.c), 0, "a2");
const $value = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content__value));
const $pattern2 = _action(/*@__PURE__*/ _let(4, ($scope) => $load($scope, $scope.e[0])), ($scope) => $scope.d, 0, "a1");
const $load__script = _script("a4", ($scope) => _on($scope.a, "click", $scope.f));
const $load = /*@__PURE__*/ _const(5, $load__script);
const $loadFn2 = ($scope) => function() {
	return $value($scope, new Promise((resolve) => {
		globalThis.settle = resolve;
	}));
};
_resumed.a0 = $loadFn2;
