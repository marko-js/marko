// template.marko
const $for_content__count = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _for_closure(0, ($scope) => _text($scope.b, $scope._.g), 7));
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => {
	_text($scope.c, $scope.g);
	$for_content__count($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
