// lib.ts
const lib = { unit: "km" };

// template.marko
const $Panel_content__walks = "D l";
const $Panel_content__template = "<em> </em>";
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $Panel_content__unit__OR__a__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko_2_$global_brand#0:11_unit#3_a#4", ($scope) => _text($scope["#text/0"], _debug_global_read($scope.$global, "brand") + $scope.unit + $scope.a), 6, "brand");
const $Panel_content__unit__OR__a = /*@__PURE__*/ _or(5, $Panel_content__unit__OR__a__$global_brand, "__tests__/template.marko_2_unit#3_a#4/setup");
const $Panel_content__unit = /*@__PURE__*/ _const("unit", $Panel_content__unit__OR__a);
const $Panel_content__a = /*@__PURE__*/ _const("a", $Panel_content__unit__OR__a);
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => {
	$Panel_content__unit($scope, $temp.unit);
	$Panel_content__a($scope, $temp.a);
};
const $if_content__input_label = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Panel_content__a($scope["#childScope/0"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$Panel_content__unit($scope["#childScope/0"], lib.unit);
};
const $if = /*@__PURE__*/ _if("#text/0", $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#5/fill", "open/5", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
