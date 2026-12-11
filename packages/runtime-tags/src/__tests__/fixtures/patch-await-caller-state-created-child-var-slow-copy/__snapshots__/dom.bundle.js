// tags/child-counter.marko
const $n = /*@__PURE__*/ _fill_let("b1", 2, ($scope) => {
	_text($scope.b, $scope.c);
	_return($scope, $scope.c);
});
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.c + 1);
}));

// tags/show-await.marko
const $await_content__v = _var_resume("c0", ($scope, v) => _text($scope.c, v));
const $await_content__$params = ($scope, x) => _text($scope.d, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_promise($scope.a, $scope._.g), "a3");
const $p = /*@__PURE__*/ _fill_let("a2", 6, $if_content__p);
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
