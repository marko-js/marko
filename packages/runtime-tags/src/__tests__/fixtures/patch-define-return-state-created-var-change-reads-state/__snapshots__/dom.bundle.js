// template.marko
const $if_content__value = _var_resume("a4", ($scope, value) => _text($scope.c, value));
const $if_content__setup__script = _script("a5", ($scope) => _on($scope.d, "click", function() {
	_var_change($scope.a, 10);
}));
const $Thing_content__n = /*@__PURE__*/ _closure_get_setup("a3", 7, ($scope) => {
	_return($scope, $scope._.g);
	_return_change($scope, $valueChange($scope));
});
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(6, ($scope) => {
	_text($scope.c, $scope.g);
	$n__closure($scope);
}));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.g + 1);
}));
const $valueChange = ($scope) => function(v) {
	$n($scope._, $scope._.g + v);
};
_resumed.a0 = $valueChange;
