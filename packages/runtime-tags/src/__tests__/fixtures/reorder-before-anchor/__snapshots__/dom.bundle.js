// template.marko
const $await_content__count = /*@__PURE__*/ _let(5, ($scope) => _text($scope.c, $scope.f));
const $await_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$await_content__count($scope, +$scope.f + 1);
}));
const $placeholder_content = _content("a1", "loading");
