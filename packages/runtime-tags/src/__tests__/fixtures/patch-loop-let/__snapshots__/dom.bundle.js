// template.marko
const $for_content__votes = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(7, ($scope) => _text($scope.b, $scope.h)));
const $for_content__setup = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$for_content__votes($scope, +$scope.h + 1);
}));
