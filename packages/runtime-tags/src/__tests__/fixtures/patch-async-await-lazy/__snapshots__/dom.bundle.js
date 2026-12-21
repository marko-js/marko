// template.marko
const $placeholder_content = _content$1("a3", "loading");
const $count = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(12, ($scope) => _text($scope.e, $scope.m)));
const $setup__script = _script("a0", ($scope) => _on($scope.d, "click", function() {
	$count($scope, +$scope.m + 1);
}));
