// template.marko
const $for_content__n = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _for_closure(2, ($scope) => _text($scope.c, $scope._.g), 7));
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => {
	_text($scope.b, $scope.g);
	$for_content__n($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
