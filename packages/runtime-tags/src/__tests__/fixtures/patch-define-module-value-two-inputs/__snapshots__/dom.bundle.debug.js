// lib.ts
const lib = { unit: "km" };

// template.marko
const $Panel_content__walks = "D lD l";
const $Panel_content__template = "<em> </em><em> </em>";
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $Panel_content__unit__OR__a = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/unit+a#5", 6, ($scope) => _text($scope["#text/0"], $scope.a + $scope.unit));
const $Panel_content__unit__OR__b = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/unit+b#6", 8, ($scope) => _text($scope["#text/1"], $scope.b + $scope.unit));
const $Panel_content__unit = /*@__PURE__*/ _const("unit", ($scope) => {
	$Panel_content__unit__OR__a($scope);
	$Panel_content__unit__OR__b($scope);
});
const $Panel_content__a = /*@__PURE__*/ _const("a", $Panel_content__unit__OR__a);
const $Panel_content__b = /*@__PURE__*/ _const("b", $Panel_content__unit__OR__b);
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => {
	$Panel_content__unit($scope, $temp.unit);
	$Panel_content__a($scope, $temp.a);
	$Panel_content__b($scope, $temp.b);
};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Panel_content__a($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__input_other._($scope);
	$Panel_content__unit($scope["#childScope/0"], lib.unit);
};
const $if_content__input_other = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_other#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Panel_content__b($scope["#childScope/0"], $scope._.input_other)));
const $if = /*@__PURE__*/ _if("#text/0", $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/6", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_other($scope, input.other);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
const $input_other = /*@__PURE__*/ _const("input_other", $if_content__input_other);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
