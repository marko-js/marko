// tags/show-await.marko
const $await_content2__$params = ($scope, y) => _text($scope.a, y);
const $await_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $await_content__input_label__OR__x = /*@__PURE__*/ _or(3, ($scope) => $await_content__await_promise($scope, Promise.resolve($scope.c + ":" + $scope._.e)), "b1");
const $await_content__$params = /* @__PURE__ */ _const(2, $await_content__input_label__OR__x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $p = /*@__PURE__*/ _fill_let("a1", 6, ($scope) => $input_promise($scope.b, $scope.g));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
