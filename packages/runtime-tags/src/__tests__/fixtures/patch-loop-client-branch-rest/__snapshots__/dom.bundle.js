// template.marko
const $if_content2__x__OR__$rest = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.j + ":" + Object.keys($scope._.k).join("+")));
const $if_content2__x = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(3, 0, $if_content2__x__OR__$rest));
const $if_content2__setup = ($scope) => {
	$if_content2__x._($scope);
	$if_content2__$rest._($scope);
};
const $if_content2__$rest = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(3, 0, $if_content2__x__OR__$rest));
const $if_content__rest = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(2, 0, ($scope) => _text($scope.a, $scope._.M + ":" + Object.keys($scope._.i).join("+"))));
const $for_content__if = /*@__PURE__*/ _if(2, "<p> </p>", "D ", $if_content__rest);
const $for_content__if2 = /*@__PURE__*/ _if(3, "<i> </i>", "D ", $if_content2__setup);
const $for_content__open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(7, ($scope) => {
	$for_content__if($scope, $scope.h ? 0 : 1);
	$for_content__if2($scope, !$scope.h ? 0 : 1);
}));
const $for_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$for_content__open($scope, !$scope.h);
}));
