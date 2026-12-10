// template.marko
const $Inner_content__Y__OR__z = /*@__PURE__*/ _or(4, ($scope) => _text($scope.a, $scope._.n + $scope.d), "a1");
const $Inner_content__Y = /*@__PURE__*/ _closure_get(14, $Inner_content__Y__OR__z, "a2");
const $Box_content__a__OR__m = /*@__PURE__*/ _or(10, ($scope) => _text($scope.b, $scope.j + $scope.g), "a5");
const $Box_content__Y = /*@__PURE__*/ _const(13, /* @__PURE__ */ _closure($Inner_content__Y));
const $Box_content__n__OR__m = /*@__PURE__*/ _or(11, ($scope) => $Box_content__Y($scope, $scope.j + $scope.i));
const $Box_content__m = /*@__PURE__*/ _const(9, ($scope) => {
	$Box_content__a__OR__m($scope);
	$Box_content__n__OR__m($scope);
});
const $Box_content__obj = /*@__PURE__*/ _fill_let("a6", 8, ($scope) => {
	$Box_content__m($scope, $scope.i + "!");
	$Box_content__n__OR__m($scope);
});
const $Box_content__setup__script = _script("a4", ($scope) => _on($scope.c, "click", function() {
	$Box_content__obj($scope, "K");
}));
