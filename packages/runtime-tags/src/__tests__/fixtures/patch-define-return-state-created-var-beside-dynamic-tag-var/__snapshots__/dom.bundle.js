// template.marko
const $Thing_content__n = /*@__PURE__*/ _closure_get_setup("a4", 11, ($scope) => _return($scope, $scope._.i));
const $if_content__a = _var_resume("a1", ($scope, a) => _text($scope.e, a));
const $if_content__x = _var_resume("a2", ($scope, x) => _text($scope.f, x));
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(8, ($scope) => {
	_text($scope.c, $scope.i);
	$n__closure($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.i + 1);
}));
