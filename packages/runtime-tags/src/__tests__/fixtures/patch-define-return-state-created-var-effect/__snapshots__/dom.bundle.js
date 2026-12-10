// template.marko
const $if_content__value__script = _script("a3", ($scope) => console.log("value", $scope.c));
const $if_content__value = _var_resume("a2", /*@__PURE__*/ _const(2, $if_content__value__script));
const $Thing_content__n = /*@__PURE__*/ _closure_get(7, ($scope) => _return($scope, $scope._.g), "a1");
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill_let("a6", 6, ($scope) => {
	_text($scope.c, $scope.g);
	$n__closure($scope);
});
const $setup__script = _script("a5", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.g + 1);
}));
