// tags/panel.marko
const $for_content__q = /*@__PURE__*/ _register("b7", /*@__PURE__*/ _for_closure(1, ($scope) => $Box_content__v($scope.a, $scope._.f), 6));
const $if_content__q = /*@__PURE__*/ _closure_get_setup("b3", 6, ($scope) => _text($scope.a, $scope._._.f), ($scope) => $scope._._);
const $if_content__setup = $if_content__q;
const $Box_content__v__OR__n = /*@__PURE__*/ _or(7, ($scope) => _text($scope.b, $scope.f + $scope.g));
const $Box_content__n = /*@__PURE__*/ _fill("b5", /*@__PURE__*/ _let(6, $Box_content__v__OR__n));
const $Box_content__setup__script = _script("b2", ($scope) => _on($scope.a, "click", function() {
	$Box_content__n($scope, +$scope.g + 1);
}));
const $Box_content__if = /*@__PURE__*/ _if(2, "<i> </i>", "D ", $if_content__setup);
const $Box_content__v = /*@__PURE__*/ _const(5, ($scope) => {
	$Box_content__if($scope, $scope.f ? 0 : 1);
	$Box_content__v__OR__n($scope);
});
const $q__closure = /*@__PURE__*/ _closure($if_content__q);
const $q = /*@__PURE__*/ _fill("b4", /*@__PURE__*/ _let(5, ($scope) => {
	$q__closure($scope);
	$for_content__q($scope);
}));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$q($scope, $scope.f + "!");
}));
