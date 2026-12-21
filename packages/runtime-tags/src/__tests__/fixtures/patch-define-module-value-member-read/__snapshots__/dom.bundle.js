// lib.ts
const lib = { unit: { u: "km" } };

// template.marko
const $Panel_content__walks = "D l";
const $Panel_content__template = "<em> </em>";
const $Panel_content__unit_u__OR__a = /*@__PURE__*/ _or_setup("a4", 6, ($scope) => _text($scope.a, $scope.f + $scope.e));
const $Panel_content__unit_u = /*@__PURE__*/ _const(4, $Panel_content__unit_u__OR__a);
const $Panel_content__a = /*@__PURE__*/ _const(5, $Panel_content__unit_u__OR__a);
const $Panel_content__tag_input_unit = ($scope, unit) => $Panel_content__unit_u($scope, unit?.u);
const $if_content__input_label = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $Panel_content__a($scope.a, $scope._.e)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$Panel_content__tag_input_unit($scope.a, lib.unit);
};
const $if = /*@__PURE__*/ _if(0, $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.f);
}));
