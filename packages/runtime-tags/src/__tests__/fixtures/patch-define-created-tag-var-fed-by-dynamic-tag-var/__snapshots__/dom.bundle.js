// template.marko
const $Thing_content__n = /*@__PURE__*/ _closure_get_setup("a4", 11, ($scope) => _text($scope.a, $scope._.i));
const $Thing_content__k = /*@__PURE__*/ _const(3, ($scope) => _return($scope, $scope.d));
const $if_content__x = _var_resume("a1", ($scope, x) => $Thing_content__k($scope.c, x));
const $if_content__value = _var_resume("a2", ($scope, value) => _text($scope.e, value));
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(8, ($scope) => {
	_text($scope.c, $scope.i);
	$n__closure($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.i + 1);
}));
