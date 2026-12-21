// template.marko
const $Label_content__v__OR__m = /*@__PURE__*/ _or(5, ($scope) => _text($scope.a, $scope.d + $scope.e));
const $Label_content__m = _fill("a9", /*@__PURE__*/ _let(4, $Label_content__v__OR__m));
const $Label_content__v = /*@__PURE__*/ _const(3, $Label_content__v__OR__m);
const $Box_content__v__OR__n__script = _script("a2", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.f, $scope.e);
});
const $Box_content__v__OR__n = /*@__PURE__*/ _or(6, $Box_content__v__OR__n__script);
const $Box_content__n = /*@__PURE__*/ _fill("a8", /*@__PURE__*/ _let(5, ($scope) => {
	_text($scope.b, $scope.f);
	$Box_content__v__OR__n($scope);
}));
const $Box_content__setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$Box_content__n($scope, +$scope.f + 1);
}));
const $Box_content__v = /*@__PURE__*/ _const(4, $Box_content__v__OR__n);
const $if_content__q = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(4, ($scope) => {
	_text($scope.b, $scope.e);
	$Box_content__v($scope.c, $scope.e);
	$Label_content__v($scope.d, $scope.e);
}));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$if_content__q($scope, $scope.e + "!");
}));
