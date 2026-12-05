// template.marko
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content("a4", "<s> </s>", "D ", 0, $catch_content__$params);
const $placeholder_content = _content("a3", "<i>placeholder</i>");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get(9, ($scope) => $try_content__await_promise($scope, $scope._.d), 0, "a2");
const $value = /*@__PURE__*/ _let(3, /* @__PURE__ */ _closure($try_content__value));
const $label = /*@__PURE__*/ _draft(4, ($scope) => _text($scope.a, $scope.e));
const $pattern2 = _action(/*@__PURE__*/ _let(7, ($scope) => $load($scope, $scope.h[0])), ($scope) => $scope.g, 0, "a1");
const $load__script = _script("a5", ($scope) => _on($scope.b, "click", $scope.i));
const $load = /*@__PURE__*/ _const(8, $load__script);
const $loadFn2 = ($scope) => function() {
	$label($scope, "loading");
	return $value($scope, new Promise((_, reject) => {
		globalThis.fail = reject;
	})).catch(() => {});
};
_resumed.a0 = $loadFn2;
