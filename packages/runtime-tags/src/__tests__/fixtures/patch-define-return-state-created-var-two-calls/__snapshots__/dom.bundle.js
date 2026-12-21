// template.marko
const $if_content2__x = /*@__PURE__*/ _register("a10", /*@__PURE__*/ _if_closure(2, 0, ($scope) => _text($scope.e, $scope._.e)));
const $if_content2__y = _var_resume("a4", ($scope, y) => _text($scope.f, y));
const $if_content2__z = _var_resume("a5", ($scope, z) => _text($scope.g, z));
const $Thing_content__n = /*@__PURE__*/ _closure_get_setup("a3", 9, ($scope) => _return($scope, $scope._.h));
const $if_content__x = _var_resume("a1", /*@__PURE__*/ _const(4, ($scope) => {
	_text($scope.d, $scope.e);
	$if_content2__x($scope);
}));
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.c, $scope.h);
	$n__closure($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.h + 1);
}));
