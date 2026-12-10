// template.marko
const $placeholder_content = _content("a0", "loading");
const $count = /*@__PURE__*/ _let(4, ($scope) => _text($scope.b, $scope.e));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.e + 1);
}));
