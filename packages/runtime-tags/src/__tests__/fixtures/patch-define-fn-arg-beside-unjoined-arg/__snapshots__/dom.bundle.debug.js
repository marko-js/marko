// lib.ts
const units = [
	"",
	"K",
	"M"
];
const lib = { format(value) {
	return value.toUpperCase() + units[value.length % units.length];
} };

// template.marko
const $Panel_content__walks = "D lD l";
const $Panel_content__template = "<em> </em><b> </b>";
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $Panel_content__fmt__OR__label = /*@__PURE__*/ _or(6, ($scope) => _text($scope["#text/0"], $scope.fmt($scope.label)), "__tests__/template.marko_2_fmt#4_label#5/setup");
const $Panel_content__fmt = /*@__PURE__*/ _const("fmt", $Panel_content__fmt__OR__label);
const $Panel_content__label = /*@__PURE__*/ _const("label", $Panel_content__fmt__OR__label);
const $Panel_content__title = ($scope, title) => _text($scope["#text/1"], title);
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => {
	$Panel_content__fmt($scope, $temp.fmt);
	$Panel_content__label($scope, $temp.label);
	$Panel_content__title($scope, $temp.title);
};
const $if_content__input_label = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Panel_content__label($scope["#childScope/0"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__input_title._($scope);
	$Panel_content__fmt($scope["#childScope/0"], $fmt);
};
const $if_content__input_title = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Panel_content__title($scope["#childScope/0"], $scope._.input_title), "__tests__/template.marko_1_input_title#0:5/setup");
const $if = /*@__PURE__*/ _if("#text/0", $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#6/fill", "open/6", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_title($scope, input.title);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
const $input_title = /*@__PURE__*/ _const("input_title", $if_content__input_title);
function $fmt(value) {
	return lib.format(value);
}
_resumed["__tests__/template.marko_1/fmt"] = $fmt;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
