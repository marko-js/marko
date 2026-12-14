// tags/panel.marko
const $if_content2__q = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $Tree_content__v($scope.a, $scope._.f), "b8");
const $if_content__q = /*@__PURE__*/ _closure_get(6, ($scope) => $Tree_content__v($scope.a, "r" + $scope._._.f), "b0", ($scope) => $scope._._);
const $Tree_content__v__OR__n = /*@__PURE__*/ _or(8, ($scope) => _text($scope.b, $scope.f + $scope.h));
const $Tree_content__n = /*@__PURE__*/ _fill_let("b5", 7, $Tree_content__v__OR__n);
const $Tree_content__setup__script = _script("b4", ($scope) => _on($scope.a, "click", function() {
	$Tree_content__n($scope, +$scope.h + 1);
}));
const $Tree_content__v = /*@__PURE__*/ _const(5, $Tree_content__v__OR__n);
const $q__closure = /*@__PURE__*/ _closure($if_content__q);
const $q = /*@__PURE__*/ _fill_let("b7", 5, ($scope) => {
	$q__closure($scope);
	$if_content2__q($scope);
});
const $setup__script = _script("b6", ($scope) => _on($scope.a, "click", function() {
	$q($scope, $scope.f + "!");
}));
