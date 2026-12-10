// template.marko
const $Outer_content__value = _var_resume("a2", ($scope, value) => _text($scope.c, value));
const $Thing_content__n = /*@__PURE__*/ _closure_get(7, ($scope) => _return($scope, $scope._.g), "a1");
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill_let("a6", 6, ($scope) => {
	_text($scope.c, $scope.g);
	$n__closure($scope);
});
const $setup__script = _script("a5", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.g + 1);
}));
