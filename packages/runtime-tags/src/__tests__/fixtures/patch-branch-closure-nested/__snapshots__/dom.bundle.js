// template.marko
const $if_content2__count = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.a, $scope._.c)));
const $if_content__count = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, $if_content2__count));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$if_content__count($scope, +$scope.c + 1);
}));
