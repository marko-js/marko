// template.marko
const $important = /*@__PURE__*/ _let(2, ($scope) => _portal_with($scope, ".target-box", (el) => _portal_style_item($scope, 0, 1, el, "color", $scope.c ? "red !important" : "blue"), 1));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$important($scope, !$scope.c);
}));
