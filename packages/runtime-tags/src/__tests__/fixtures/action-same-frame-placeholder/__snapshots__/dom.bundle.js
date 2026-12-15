// template.marko
const $await_content2__$params = ($scope, v) => _text($scope.a, v);
const $placeholder_content2 = _content("a5", "<i>loading</i>");
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $placeholder_content = _content("a3", "<i>other loading</i>");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $try_content2__value = /*@__PURE__*/ _closure_get(12, ($scope) => $try_content2__await_promise($scope, $scope._.g), 0, "a4");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__other = /*@__PURE__*/ _closure_get(11, ($scope) => $try_content__await_promise($scope, $scope._.f), 0, "a2");
const $other = /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($try_content__other));
const $value = /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($try_content2__value));
const $pattern2 = _action(/*@__PURE__*/ _let(8, ($scope) => {
	$load($scope, $scope.i[0]);
	$pending($scope, $scope.i[1]);
}), "a1", ($scope) => $scope.h, 1);
const $setup__script = _script("a7", ($scope) => _on($scope.b, "click", function() {
	$other($scope, new Promise(() => {}));
}));
const $load__script = _script("a6", ($scope) => _on($scope.c, "click", $scope.j));
const $load = /*@__PURE__*/ _const(9, $load__script);
const $pending = /*@__PURE__*/ _const(10, ($scope) => _text($scope.a, $scope.k ? "pending" : "idle"));
const $loadFn2 = ($scope) => function() {
	$value($scope, new Promise(() => {}));
};
_resumed.a0 = $loadFn2;
