// tags/panel.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_unit__$global_brand = /*@__PURE__*/ _fill_global("__tests__/tags/panel.marko/global/$global_brand#0", /*@__PURE__*/ _global_or(4, ($scope) => _text($scope["#text/0"], _debug_global_read($scope.$global, "brand") + $scope.input_unit)), "brand");
const $input_unit = /*@__PURE__*/ _const("input_unit", $input_unit__$global_brand);
const $input = ($scope, input) => $input_unit($scope, input.unit);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "D l", 0, $input);

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $if_content__setup = ($scope) => $input_unit($scope["#childScope/0"], "km");
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
