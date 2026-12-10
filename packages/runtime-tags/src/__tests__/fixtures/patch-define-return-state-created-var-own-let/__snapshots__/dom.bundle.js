// template.marko
const $if_content__value = _var_resume("a4", ($scope, value) => _text($scope.c, value));
const $Thing_content__n = /*@__PURE__*/ _closure_get(6, ($scope) => _text($scope.b, $scope._.f), "a3");
const $Thing_content__m = /*@__PURE__*/ _fill_let("a2", 3, ($scope) => {
	_text($scope.c, $scope.d);
	_return($scope, $scope.d);
});
const $Thing_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$Thing_content__m($scope, +$scope.d + 1);
}));
const $n = /*@__PURE__*/ _fill_let("a7", 5, /* @__PURE__ */ _closure($Thing_content__n));
const $setup__script = _script("a6", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.f + 1);
}));
