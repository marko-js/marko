// template.marko
const $if_content__value__script = _script("a4", ($scope) => console.log("value", $scope.c));
const $if_content__value = _var_resume("a3", /*@__PURE__*/ _const(2, $if_content__value__script));
const $Thing_content__n = /*@__PURE__*/ _closure_get_setup("a2", 7, ($scope) => _return($scope, $scope._.g));
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(6, ($scope) => {
	_text($scope.c, $scope.g);
	$n__closure($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.g + 1);
}));
