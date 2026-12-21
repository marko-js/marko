// lib.ts
const lib = { unit: "km" };

// template.marko
const $Panel_content__walks = "D lD l";
const $Panel_content__template = "<em> </em><em> </em>";
const $Panel_content__unit__OR__a = /*@__PURE__*/ _or_setup("a5", 6, ($scope) => _text($scope.a, $scope.f + $scope.e));
const $Panel_content__unit__OR__b = /*@__PURE__*/ _or_setup("a6", 8, ($scope) => _text($scope.b, $scope.h + $scope.e));
const $Panel_content__unit = /*@__PURE__*/ _const(4, ($scope) => {
	$Panel_content__unit__OR__a($scope);
	$Panel_content__unit__OR__b($scope);
});
const $Panel_content__a = /*@__PURE__*/ _const(5, $Panel_content__unit__OR__a);
const $Panel_content__b = /*@__PURE__*/ _const(7, $Panel_content__unit__OR__b);
const $if_content__input_label = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $Panel_content__a($scope.a, $scope._.e)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__input_other._($scope);
	$Panel_content__unit($scope.a, lib.unit);
};
const $if_content__input_other = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $Panel_content__b($scope.a, $scope._.f)));
const $if = /*@__PURE__*/ _if(0, $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.g);
}));
