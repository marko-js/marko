// template.marko
const $if_content2__out = /*@__PURE__*/ _register("a7", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.l)));
const $AliasBox_content__setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$AliasBox_content__obj($scope, {
		k: "K",
		v: false
	});
}));
const $AliasBox_content__out = /*@__PURE__*/ _const(11, $if_content2__out);
const $AliasBox_content__a__OR__m = /*@__PURE__*/ _or_setup("a5", 10, ($scope) => $AliasBox_content__out($scope, $scope.j + $scope.f));
const $AliasBox_content__m = /*@__PURE__*/ _const(9, $AliasBox_content__a__OR__m);
const $AliasBox_content__k__OR__v = ($scope) => $AliasBox_content__m($scope, $scope.i ? $scope.h : "x");
const $AliasBox_content__obj = _let(6, ($scope) => {
	$AliasBox_content__k($scope, $scope.g.k);
	$AliasBox_content__v($scope, $scope.g.v);
	$AliasBox_content__k__OR__v($scope);
});
const $AliasBox_content__k = /*@__PURE__*/ _const(7);
const $AliasBox_content__v = /*@__PURE__*/ _const(8);
