// template.marko
const $await_content3__$params = ($scope, v) => _text($scope.a, v);
const $await_content2__$params = ($scope, v) => _text($scope.a, v);
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $placeholder_content = _content$1("a4", "<i>placeholder</i>");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get(12, ($scope) => $try_content__await_promise($scope, $scope._.f), "a2");
const $try_content__await_promise2 = /*@__PURE__*/ _await_promise(1, $await_content2__$params);
const $try_content__other = /*@__PURE__*/ _closure_get(13, ($scope) => $try_content__await_promise2($scope, $scope._.g), "a3");
const $await_promise = /*@__PURE__*/ _await_promise(4, $await_content3__$params);
const $value__closure = /*@__PURE__*/ _closure($try_content__value);
const $value = /*@__PURE__*/ _fill_let("a7", 5, ($scope) => {
	$await_promise($scope, $scope.f);
	$value__closure($scope);
});
const $other = /*@__PURE__*/ _fill_let("a8", 6, /* @__PURE__ */ _closure($try_content__other));
const $label = /*@__PURE__*/ _fill_draft("a9", 7, ($scope) => _text($scope.a, $scope.h));
const $pattern2 = _action(_let(10, ($scope) => $load($scope, $scope.k[0])), ($scope) => $scope.j, 0, "a1");
const $setup__script = _script("a5", ($scope) => _on($scope.c, "click", function() {
	$label($scope, "typed");
	$other($scope, new Promise((resolve) => {
		globalThis.settleOther = resolve;
	}));
}));
const $load__script = _script("a6", ($scope) => _on($scope.b, "click", $scope.l));
const $load = /*@__PURE__*/ _const(11, $load__script);
const $loadFn2 = ($scope) => function() {
	$label($scope, "loading");
	return $value($scope, new Promise((resolve) => {
		globalThis.settle = resolve;
	}));
};
_resumed.a0 = $loadFn2;
