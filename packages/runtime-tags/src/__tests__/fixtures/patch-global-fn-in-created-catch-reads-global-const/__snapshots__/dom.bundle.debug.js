// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $catch_content__fmt__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#5", /*@__PURE__*/ _global_or(3, ($scope) => _text($scope["#text/0"], $scope.fmt(_debug_global_read($scope.$global, "brand")))), "brand");
const $catch_content__fmt = /*@__PURE__*/ _const("fmt", $catch_content__fmt__$global_brand);
const $catch_content__unit = /*@__PURE__*/ _const("unit", ($scope) => $catch_content__fmt($scope, $fmt($scope)));
const $catch_content__setup__$global_unit = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_unit#4", ($scope) => $catch_content__unit($scope, $scope.$global.unit), "unit");
const $catch_content__setup = $catch_content__setup__$global_unit;
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<em> </em>", "D ", $catch_content__setup);
const $try_content__input_early = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_early#1", "input_early/4", ($scope) => _text($scope["#text/0"], $scope._.input_early ? boom("early") : "ok"));
const $try_content__setup = $try_content__input_early;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_early($scope, input.early);
const $input_early__closure = /*@__PURE__*/ _closure($try_content__input_early);
const $input_early = /*@__PURE__*/ _const("input_early", $input_early__closure);
const $fmt = /*@__PURE__*/ _register("__tests__/template.marko/fn/$fmt#0", ($scope) => (b) => b + $scope.unit);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
