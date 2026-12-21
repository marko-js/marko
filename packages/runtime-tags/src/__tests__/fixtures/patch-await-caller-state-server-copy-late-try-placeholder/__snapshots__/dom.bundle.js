// tags/show-await.marko
const $placeholder_content__input_label = /*@__PURE__*/ _closure_get_setup("b1", 5, ($scope) => _text($scope.a, $scope._._.e), ($scope) => $scope._._, "b4", 0);
const $placeholder_content = _content$1("b0", "wait <!>", "b%", $placeholder_content__input_label);
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_promise($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
