// template.marko
const $if_content__notes = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(2, ($scope) => _text($scope.a, $scope.c)));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$if_content__notes($scope, +$scope.c + 1);
}));
