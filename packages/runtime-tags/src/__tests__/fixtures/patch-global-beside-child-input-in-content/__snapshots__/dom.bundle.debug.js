// tags/wrap.marko
const $template$2 = "<div><!></div>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$2, "D%l", 0, $input$1);

// tags/panel.marko
const $template$1 = $template$2;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l");
const $wrap_content__input_unit__$global_brand = /*@__PURE__*/ _fill_global("__tests__/tags/panel.marko/global/$global_brand#2", /*@__PURE__*/ _global_or(1, ($scope) => _text($scope["#text/0"], _debug_global_read($scope.$global, "brand") + $scope._.input_unit)), "brand");
const $wrap_content__input_unit = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_unit#1", "input_unit/4", $wrap_content__input_unit__$global_brand);
const $wrap_content__setup = $wrap_content__input_unit;
const $wrap_content = /*@__PURE__*/ _content("__tests__/tags/panel.marko/content#0", "<em> </em>", "D ", $wrap_content__setup);
function $setup$1($scope) {
	$input_content_direct($scope["#childScope/0"], $wrap_content($scope));
}
const $input = ($scope, input) => $input_unit($scope, input.unit);
const $input_unit__closure = /*@__PURE__*/ _closure($wrap_content__input_unit);
const $input_unit = /*@__PURE__*/ _const("input_unit", $input_unit__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $if_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$input_unit($scope["#childScope/0"], "km");
};
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
