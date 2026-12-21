// lib.ts
const lib = { unit: { u: "km" } };

// template.marko
const $Panel_content__walks = "D l";
const $Panel_content__template = "<em> </em>";
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $Panel_content__unit_u__OR__a = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/unit_u+a#4", 6, ($scope) => _text($scope["#text/0"], $scope.a + $scope.unit_u));
const $Panel_content__unit_u = /*@__PURE__*/ _const("unit_u", $Panel_content__unit_u__OR__a);
const $Panel_content__a = /*@__PURE__*/ _const("a", $Panel_content__unit_u__OR__a);
const $Panel_content__tag_input_unit = ($scope, unit) => $Panel_content__unit_u($scope, unit?.u);
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => {
	$Panel_content__tag_input_unit($scope, $temp.unit);
	$Panel_content__a($scope, $temp.a);
};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Panel_content__a($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$Panel_content__tag_input_unit($scope["#childScope/0"], lib.unit);
};
const $if = /*@__PURE__*/ _if("#text/0", $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
