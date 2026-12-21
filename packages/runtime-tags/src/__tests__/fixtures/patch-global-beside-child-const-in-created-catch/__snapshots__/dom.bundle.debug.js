// tags/unit-view.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $unit__$global_brand = /*@__PURE__*/ _fill_global("__tests__/tags/unit-view.marko/global/$global_brand#0", /*@__PURE__*/ _global_or(2, ($scope) => _text($scope["#text/0"], _debug_global_read($scope.$global, "brand") + $scope.unit)), "brand");
const $unit = /*@__PURE__*/ _const("unit", $unit__$global_brand);
function $setup$1($scope) {
	$unit($scope, "km");
}
var unit_view_default = /*@__PURE__*/ _template("__tests__/tags/unit-view.marko", $template$1, "D l", $setup$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $catch_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $catch_content = _content_resume("__tests__/template.marko/content#1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $catch_content__setup);
const $try_content__input_early = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_early#0", "input_early/4", ($scope) => _text($scope["#text/0"], $scope._.input_early ? boom("early") : "ok"));
const $try_content__setup = $try_content__input_early;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_early($scope, input.early);
const $input_early__closure = /*@__PURE__*/ _closure($try_content__input_early);
const $input_early = /*@__PURE__*/ _const("input_early", $input_early__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
