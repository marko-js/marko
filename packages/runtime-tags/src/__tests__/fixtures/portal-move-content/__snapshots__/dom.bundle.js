// template.marko
const $target = /*@__PURE__*/ _let(5, ($scope) => _portal_place($scope, $scope.f, (el) => _portal_move($scope, "Ab", el)));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$target($scope, $scope.f === "#a" ? "#b" : "#a");
}));
