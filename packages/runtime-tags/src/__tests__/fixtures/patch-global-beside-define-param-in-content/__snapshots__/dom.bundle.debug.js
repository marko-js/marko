// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input = ($scope, input) => $input_content($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "D%l", 0, $input);

// template.marko
const $Panel_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l");
const $Panel_content__template = $template$1;
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $wrap_content__unit__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko_3_$global_brand#0:10_unit#1:3", ($scope) => _text($scope["#text/0"], _debug_global_read($scope.$global, "brand") + $scope._.unit), 1, "brand");
const $wrap_content__unit = /*@__PURE__*/ _closure_get("unit/4", $wrap_content__unit__$global_brand, "__tests__/template.marko_3_unit#1:3/subscribe");
const $wrap_content__setup = $wrap_content__unit;
const $wrap_content = /*@__PURE__*/ _content("__tests__/template.marko_3*content", "<em> </em>", "D ", $wrap_content__setup);
const $if_content__setup = ($scope) => {
	$Panel_content__setup($scope["#childScope/0"]);
	$Panel_content__tag_input_unit($scope["#childScope/0"], "km");
};
const $Panel_content__setup = ($scope) => $input_content_direct($scope["#childScope/0"], $wrap_content($scope));
const $Panel_content__tag_input_unit__closure = /*@__PURE__*/ _closure($wrap_content__unit);
const $Panel_content__tag_input_unit = /*@__PURE__*/ _const("unit", $Panel_content__tag_input_unit__closure);
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => $Panel_content__tag_input_unit($scope, $temp.unit);
const $if = /*@__PURE__*/ _if("#text/0", $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#2/fill", "open/2", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
