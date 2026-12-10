// template.marko
const $Label_content__a__OR__b = /*@__PURE__*/ _or(5, ($scope) => _text($scope.a, $scope.d + $scope.e), "a4");
const $Label_content__a = /*@__PURE__*/ _const(3, $Label_content__a__OR__b);
const $Label_content__b = /*@__PURE__*/ _const(4, $Label_content__a__OR__b);
const $Box_content__a__OR__b__script = _script_patch("a1 c d", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.c, $scope.d);
});
const $Box_content__a__OR__b = /*@__PURE__*/ _or(4, $Box_content__a__OR__b__script, "a2");
const $Box_content__a = /*@__PURE__*/ _const(2, $Box_content__a__OR__b);
const $Box_content__b = /*@__PURE__*/ _const(3, $Box_content__a__OR__b);
const $if_content__q = /*@__PURE__*/ _fill_let("a7", 8, ($scope) => {
	_text($scope.b, $scope.i);
	$Box_content__a($scope.c, $scope.i);
	$Box_content__a($scope.e, $scope.i);
	$Label_content__a($scope.f, $scope.i);
	$Label_content__a($scope.h, $scope.i);
});
const $if_content__r = _fill_let("a8", 9, ($scope) => {
	$Box_content__b($scope.c, $scope.j);
	$Label_content__b($scope.f, $scope.j);
});
const $if_content__setup__script = _script("a5", ($scope) => _on($scope.a, "click", function() {
	$if_content__q($scope, $scope.i + "!");
}));
