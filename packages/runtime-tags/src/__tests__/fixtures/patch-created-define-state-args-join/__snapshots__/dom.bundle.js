// template.marko
const $Label_content__a__OR__b = /*@__PURE__*/ _or(5, ($scope) => _text($scope.a, $scope.d + $scope.e));
const $Label_content__a = /*@__PURE__*/ _const(3, $Label_content__a__OR__b);
const $Label_content__b = /*@__PURE__*/ _const(4, $Label_content__a__OR__b);
const $Box_content__a__OR__b__script = _script("a2", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.c, $scope.d);
});
const $Box_content__a__OR__b = /*@__PURE__*/ _or(4, $Box_content__a__OR__b__script);
const $Box_content__a = /*@__PURE__*/ _const(2, $Box_content__a__OR__b);
const $Box_content__b = /*@__PURE__*/ _const(3, $Box_content__a__OR__b);
const $if_content__q = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(4, ($scope) => {
	_text($scope.b, $scope.e);
	$Box_content__a($scope.c, $scope.e);
	$Label_content__a($scope.d, $scope.e);
}));
const $if_content__r = _fill("a6", /*@__PURE__*/ _let(5, ($scope) => {
	$Box_content__b($scope.c, $scope.f);
	$Label_content__b($scope.d, $scope.f);
}));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$if_content__q($scope, $scope.e + "!");
}));
