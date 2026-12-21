// template.marko
const $await_content__open = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(5, ($scope) => _text($scope.c, $scope.f ? "close" : "open")));
const $await_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$await_content__open($scope, !$scope.f);
}));
