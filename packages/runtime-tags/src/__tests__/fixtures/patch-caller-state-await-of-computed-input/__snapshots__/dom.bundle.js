// tags/view.marko
const $await_content__$params = ($scope, x) => _text($scope.a, x.toFixed(1));
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// tags/mid.marko
const $input_n = ($scope, input_n) => $input_promise($scope.a, Promise.resolve(input_n));

// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_n($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
