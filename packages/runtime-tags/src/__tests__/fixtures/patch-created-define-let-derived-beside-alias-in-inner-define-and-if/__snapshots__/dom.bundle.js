// template.marko
const $Inner_content__Y__OR__z = /*@__PURE__*/ _or_setup("a12", 4, ($scope) => _text($scope.a, $scope._.o + $scope.d));
const $Inner_content__Y = /*@__PURE__*/ _closure_get_setup("a3", 16, $Inner_content__Y__OR__z);
const $if_content2__w = /*@__PURE__*/ _register("a11", /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.a, $scope._.n)));
const $Box_content__w = /*@__PURE__*/ _const(13, $if_content2__w);
const $Box_content__a__OR__m = /*@__PURE__*/ _or_setup("a9", 11, ($scope) => $Box_content__w($scope, $scope.k + $scope.g));
const $Box_content__Y = /*@__PURE__*/ _const(14, /* @__PURE__ */ _closure($Inner_content__Y));
const $Box_content__n__OR__m = /*@__PURE__*/ _or(12, ($scope) => $Box_content__Y($scope, $scope.k + $scope.j));
const $Box_content__m = /*@__PURE__*/ _const(10, ($scope) => {
	$Box_content__a__OR__m($scope);
	$Box_content__n__OR__m($scope);
});
const $Box_content__obj = /*@__PURE__*/ _fill("a8", /*@__PURE__*/ _let(9, ($scope) => {
	$Box_content__m($scope, $scope.j + "!");
	$Box_content__n__OR__m($scope);
}));
const $Box_content__setup__script = _script("a1", ($scope) => _on($scope.c, "click", function() {
	$Box_content__obj($scope, "K");
}));
