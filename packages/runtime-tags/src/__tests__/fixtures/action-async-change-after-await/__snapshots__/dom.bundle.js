// template.marko
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $placeholder_content = _content("a5", "<i>placeholder</i>");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get(16, ($scope) => $try_content__await_promise($scope, $scope._.e), 0, "a4");
const $value = /*@__PURE__*/ _let(4, /* @__PURE__ */ _closure($try_content__value));
const $label = /*@__PURE__*/ _draft(5, ($scope) => _text($scope.a, $scope.f));
const $pattern3 = _action(/*@__PURE__*/ _let(8, ($scope) => {
	$preview($scope, $scope.i[0]);
	$loading($scope, $scope.i[1]);
}), "a2", ($scope) => $scope.h, 1);
const $setup__script = _script("a6", ($scope) => _on($scope.c, "click", function() {
	$scope.n();
}));
const $pattern4 = _action(/*@__PURE__*/ _let(12, ($scope) => {
	$save($scope, $scope.m[0]);
	$saving($scope, $scope.m[1]);
}), "a3", ($scope) => $scope.l, 1);
const $saveFn3 = /*@__PURE__*/ _const(11, ($scope) => $pattern4($scope, $scope.l));
const $preview = /*@__PURE__*/ _const(9, ($scope) => $saveFn3($scope, $saveFn2($scope)));
const $loading__OR__saving = /*@__PURE__*/ _or(15, ($scope) => _text($scope.b, $scope.o || $scope.k ? "pending" : "idle"));
const $loading = /*@__PURE__*/ _const(10, $loading__OR__saving);
const $save = /*@__PURE__*/ _const(13);
const $saving = /*@__PURE__*/ _const(14, $loading__OR__saving);
const $previewFn2 = ($scope) => function() {
	$label($scope, "saved");
	$value($scope, new Promise((resolve) => {
		globalThis.settle = resolve;
	}));
};
const $saveFn2 = ($scope) => async () => {
	$label($scope, "saving");
	await new Promise((resolve) => {
		globalThis.resume = resolve;
	});
	$scope.j();
};
_resumed.a0 = $previewFn2;
_resumed.a1 = $saveFn2;
