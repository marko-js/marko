// tags/card.marko
const $await_content__$params = ($scope, x) => _text($scope.a, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $n = _fill_let("b0", 4, ($scope) => $await_promise($scope, Promise.resolve($scope.e)));

// template.marko
const $c = /*@__PURE__*/ _fill_let("a2", 8, ($scope) => _text($scope.b, $scope.i));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$c($scope, +$scope.i + 1);
}));
