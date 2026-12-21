// template.marko
const $Panel_content__walks = "D l";
const $Panel_content__template = "<em> </em>";
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $if_content__setup = ($scope) => $Panel_content__unit($scope["#childScope/0"], "km");
const $Panel_content__label__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#3", /*@__PURE__*/ _global_or(5, ($scope) => _text($scope["#text/0"], _debug_global_read($scope.$global, "brand") + $scope.label)), "brand");
const $Panel_content__label = /*@__PURE__*/ _const("label", $Panel_content__label__$global_brand);
const $Panel_content__unit = ($scope, unit) => $Panel_content__label($scope, unit + "!");
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => $Panel_content__unit($scope, $temp.unit);
const $if = /*@__PURE__*/ _if("#text/0", $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
