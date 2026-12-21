// template.marko
const $if_content2__name__OR__$data2_x = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.h + $scope._.i));
const $if_content2__name = /*@__PURE__*/ _register("a9", /*@__PURE__*/ _if_closure(2, 0, $if_content2__name__OR__$data2_x));
const $if_content2__setup = ($scope) => {
	$if_content2__name._($scope);
	$if_content2__$data2_x._($scope);
};
const $if_content2__$data2_x = /*@__PURE__*/ _register("a10", /*@__PURE__*/ _if_closure(2, 0, $if_content2__name__OR__$data2_x));
const $for_content2__if = /*@__PURE__*/ _if(2, "<p> </p>", "D ", $if_content2__setup);
const $for_content2__open = /*@__PURE__*/ _fill("a8", /*@__PURE__*/ _let(5, ($scope) => $for_content2__if($scope, $scope.f ? 0 : 1)));
const $for_content2__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$for_content2__open($scope, !$scope.f);
}));
const $if_content__name__OR__data__OR__$data_x = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.h + $scope._.j + ":" + Object.keys($scope._.i).join("+")), 2);
const $if_content__name = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(2, 0, $if_content__name__OR__data__OR__$data_x));
const $if_content__setup = ($scope) => {
	$if_content__name._($scope);
	$if_content__data._($scope);
	$if_content__$data_x._($scope);
};
const $if_content__data = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(2, 0, $if_content__name__OR__data__OR__$data_x));
const $if_content__$data_x = /*@__PURE__*/ _register("a6", /*@__PURE__*/ _if_closure(2, 0, $if_content__name__OR__data__OR__$data_x));
const $for_content__if = /*@__PURE__*/ _if(2, "<p> </p>", "D ", $if_content__setup);
const $for_content__open = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, ($scope) => $for_content__if($scope, $scope.f ? 0 : 1)));
const $for_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$for_content__open($scope, !$scope.f);
}));
