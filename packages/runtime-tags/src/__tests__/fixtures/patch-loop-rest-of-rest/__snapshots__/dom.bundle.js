// template.marko
const $if_content2__second__OR__tail = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.h + ":" + $scope._.i.join("+")));
const $if_content2__second = /*@__PURE__*/ _register("a10", /*@__PURE__*/ _if_closure(2, 0, $if_content2__second__OR__tail));
const $if_content2__setup = ($scope) => {
	$if_content2__second._($scope);
	$if_content2__tail._($scope);
};
const $if_content2__tail = /*@__PURE__*/ _register("a11", /*@__PURE__*/ _if_closure(2, 0, $if_content2__second__OR__tail));
const $for_content2__if = /*@__PURE__*/ _if(2, "<p> </p>", "D ", $if_content2__setup);
const $for_content2__open = /*@__PURE__*/ _fill("a9", /*@__PURE__*/ _let(6, ($scope) => $for_content2__if($scope, $scope.g ? 0 : 1)));
const $for_content2__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$for_content2__open($scope, !$scope.g);
}));
const $if_content__name__OR__details__OR__x__OR__others = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.h + $scope._.j + ":" + Object.keys($scope._.i).join("+") + ":" + Object.keys($scope._.k).join("+")), 3);
const $if_content__name = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(2, 0, $if_content__name__OR__details__OR__x__OR__others));
const $if_content__setup = ($scope) => {
	$if_content__name._($scope);
	$if_content__details._($scope);
	$if_content__x._($scope);
	$if_content__others._($scope);
};
const $if_content__details = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(2, 0, $if_content__name__OR__details__OR__x__OR__others));
const $if_content__x = /*@__PURE__*/ _register("a6", /*@__PURE__*/ _if_closure(2, 0, $if_content__name__OR__details__OR__x__OR__others));
const $if_content__others = /*@__PURE__*/ _register("a7", /*@__PURE__*/ _if_closure(2, 0, $if_content__name__OR__details__OR__x__OR__others));
const $for_content__if = /*@__PURE__*/ _if(2, "<p> </p>", "D ", $if_content__setup);
const $for_content__open = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(6, ($scope) => $for_content__if($scope, $scope.g ? 0 : 1)));
const $for_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$for_content__open($scope, !$scope.g);
}));
