// tags/fmt-view.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input__$global_brand = /*@__PURE__*/ _fill_global("__tests__/tags/fmt-view.marko/global/$global_brand#0", /*@__PURE__*/ _global_or(3, ($scope) => _text($scope["#text/0"], $scope.input.fn(_debug_global_read($scope.$global, "brand")))), "brand");
const $input = /*@__PURE__*/ _const("input", $input__$global_brand);
var fmt_view_default = /*@__PURE__*/ _template("__tests__/tags/fmt-view.marko", $template$1, "D l", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<i> </i><!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&D l%c`)("D l");
const $if_content__unit = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => _text($scope["#text/0"], $scope._.unit));
const $if_content__setup = $if_content__unit;
const $unit__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#1", /*@__PURE__*/ _global_or(4, ($scope) => _text($scope["#text/1"], _debug_global_read($scope.$global, "brand") + ":" + $scope.unit)), "brand");
const $unit = /*@__PURE__*/ _const("unit", ($scope) => {
	$input($scope["#childScope/0"], { fn: $fmt($scope) });
	$unit__$global_brand($scope);
	$if_content__unit($scope);
});
const $setup__$global_unit = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_unit#2", ($scope) => $unit($scope, $scope.$global.unit), "unit");
const $if = /*@__PURE__*/ _if("#text/2", "<span> </span>", "D ", $if_content__setup);
const $setup__$global_show = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_show#3", ($scope) => $if($scope, $scope.$global.show ? 0 : 1), "show");
function $setup($scope) {
	$setup__$global_unit($scope);
	$setup__$global_show($scope);
}
const $fmt = /*@__PURE__*/ _register("__tests__/template.marko/fn/$fmt#0", ($scope) => (b) => b + $scope.unit);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
