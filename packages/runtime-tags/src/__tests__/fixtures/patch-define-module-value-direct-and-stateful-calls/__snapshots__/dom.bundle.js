// lib.ts
const lib = { unit: "km" };

// template.marko
const $Panel_content__walks = "D l";
const $Panel_content__template = "<em> </em>";
const $Panel_content__unit__OR__label = /*@__PURE__*/ _or_setup("a4", 5, ($scope) => _text($scope.a, $scope.e + $scope.d));
const $Panel_content__unit = /*@__PURE__*/ _const(3, $Panel_content__unit__OR__label);
const $Panel_content__label = /*@__PURE__*/ _const(4, $Panel_content__unit__OR__label);
const $if_content__input_label = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $Panel_content__label($scope.a, $scope._.f)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$Panel_content__unit($scope.a, lib.unit);
};
const $if = /*@__PURE__*/ _if(1, $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$open($scope, !$scope.g);
}));
