// tags/show-await.marko
const $placeholder_content = _content$1("b3", "wait");
const $catch_content = _content$1("b2", "failed");
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $Card_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $Card_content__promise = $Card_content__await_promise;
const $input_promise = ($scope, input_promise) => $Card_content__promise($scope.a, input_promise);

// template.marko
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_promise($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
