// tags/show-await.marko
const $await_content2__$params = ($scope, y) => _text($scope.a, y);
const $await_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $await_content__$params = /* @__PURE__ */ _const(2, /* @__PURE__ */ _fill_global("b1", /*@__PURE__*/ _global_or(3, ($scope) => $await_content__await_promise($scope, Promise.resolve($scope.c + ":" + $scope.$.flag))), "flag"));
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_promise($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
