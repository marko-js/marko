// lib.ts
const lib = { unit: "km" };

// template.marko
const $Panel_content__walks = "D l";
const $Panel_content__template = "<em> </em>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!><button class=toggle>toggle</button>`)($Panel_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%b b`)($Panel_content__walks);
const $Panel_content__unit__OR__label = /*@__PURE__*/ _or(5, ($scope) => _text($scope["#text/0"], $scope.label + $scope.unit), "__tests__/template.marko_2_unit#3_label#4/setup");
const $Panel_content__unit = /*@__PURE__*/ _const("unit", $Panel_content__unit__OR__label);
const $Panel_content__label = /*@__PURE__*/ _const("label", $Panel_content__unit__OR__label);
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => {
	$Panel_content__unit($scope, $temp.unit);
	$Panel_content__label($scope, $temp.label);
};
const $if_content__input_label = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $Panel_content__label($scope["#childScope/0"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:5/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$Panel_content__unit($scope["#childScope/0"], lib.unit);
};
const $if = /*@__PURE__*/ _if("#text/1", $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#6/fill", "open/6", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$Panel_content__unit($scope["#childScope/0"], lib.unit);
	$open($scope, true);
	$setup__script($scope);
}
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$Panel_content__label($scope["#childScope/0"], $scope.input_label);
	$if_content__input_label($scope);
});
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
