// template.marko
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $placeholder_content = _content("a3", "<i>placeholder</i>");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get(11, ($scope) => $try_content__await_promise($scope, $scope._.e), 0, "a2");
const $value = /*@__PURE__*/ _let(4, /* @__PURE__ */ _closure($try_content__value));
const $label = /*@__PURE__*/ _draft(5, ($scope) => _text($scope.a, $scope.f));
const $pattern2 = _action(/*@__PURE__*/ _let(8, ($scope) => {
	$save($scope, $scope.i[0]);
	$pending($scope, $scope.i[1]);
}), ($scope) => $scope.h, 1, "a1");
const $setup__script = _script("a4", ($scope) => _on($scope.c, "click", function() {
	$scope.j();
}));
const $save = /*@__PURE__*/ _const(9);
const $pending = /*@__PURE__*/ _const(10, ($scope) => _text($scope.b, $scope.k ? "pending" : "idle"));
const $saveFn2 = ($scope) => async () => {
	$label($scope, "saving");
	await new Promise((resolve) => {
		globalThis.resume = resolve;
	});
	$label($scope, "saved");
	$value($scope, new Promise((resolve) => {
		globalThis.settle = resolve;
	}));
};
_resumed.a0 = $saveFn2;
