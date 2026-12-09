// tags/show-await.marko
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__n = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_promise($scope.a, Promise.resolve($scope._.g)), "a4");
const $n = /*@__PURE__*/ _fill_let("a3", 6, $if_content__n);
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
