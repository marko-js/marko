// template.marko
const $placeholder_content = _content$1("a1", "loading");
const $try_content__open = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c ? "close" : "open")));
const $try_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$try_content__open($scope, !$scope.c);
}));
