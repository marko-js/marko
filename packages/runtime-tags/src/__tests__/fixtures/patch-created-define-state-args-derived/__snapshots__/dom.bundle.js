// template.marko
const $Box_content__c__script = _script("a2", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.f);
});
const $Box_content__c = /*@__PURE__*/ _const(5, $Box_content__c__script);
const $Box_content__a__OR__b = /*@__PURE__*/ _or(4, ($scope) => $Box_content__c($scope, $scope.c + $scope.d));
const $Box_content__a = /*@__PURE__*/ _const(2, $Box_content__a__OR__b);
const $Box_content__b = /*@__PURE__*/ _const(3, $Box_content__a__OR__b);
const $if_content__q = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(3, ($scope) => {
	_text($scope.b, $scope.d);
	$Box_content__a($scope.c, $scope.d);
}));
const $if_content__r = _fill("a5", /*@__PURE__*/ _let(4, ($scope) => $Box_content__b($scope.c, $scope.e)));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$if_content__q($scope, $scope.d + "!");
}));
