// tags/show-await.marko
const $await_content__n = /*@__PURE__*/ _fill_let("b2", 5, ($scope) => _text($scope.b, $scope.f));
const $await_content__setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$await_content__n($scope, +$scope.f + 1);
}));
const $await_content__$params = ($scope, x) => _text($scope.c, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_promise($scope.a, $scope._.h), "a4");
const $p = /*@__PURE__*/ _fill_let("a3", 7, $if_content__p);
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
