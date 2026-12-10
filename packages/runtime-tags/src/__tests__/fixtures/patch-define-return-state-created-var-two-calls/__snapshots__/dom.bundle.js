// template.marko
const $if_content2__x = /*@__PURE__*/ _if_closure(2, 0, ($scope) => _text($scope.e, $scope._.e), "a10");
const $if_content2__y = _var_resume("a3", ($scope, y) => _text($scope.f, y));
const $if_content2__z = _var_resume("a4", ($scope, z) => _text($scope.g, z));
const $Thing_content__n = /*@__PURE__*/ _closure_get(9, ($scope) => _return($scope, $scope._.h), "a1");
const $if_content__x = _var_resume("a2", /*@__PURE__*/ _const(4, ($scope) => {
	_text($scope.d, $scope.e);
	$if_content2__x($scope);
}));
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill_let("a9", 7, ($scope) => {
	_text($scope.c, $scope.h);
	$n__closure($scope);
});
const $setup__script = _script("a8", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.h + 1);
}));
