// template.marko
const $await_content__second = /*@__PURE__*/ _let(4, ($scope) => _text($scope.b, $scope.e));
const $await_content__setup = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$await_content__second($scope, $scope.e + "!");
}));
const $placeholder_content = _content("a2", "loading");
const $first = /*@__PURE__*/ _let(7, ($scope) => _text($scope.b, $scope.h));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$first($scope, $scope.h + "?");
}));
