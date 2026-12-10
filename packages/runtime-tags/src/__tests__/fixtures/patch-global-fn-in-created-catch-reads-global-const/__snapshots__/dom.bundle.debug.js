// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $catch_content__fmt__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko_2_$global_brand#0:9_fmt#2", ($scope) => _text($scope["#text/0"], $scope.fmt(_debug_global_read($scope.$global, "brand"))), 3, "brand");
const $catch_content__fmt = /*@__PURE__*/ _const("fmt", $catch_content__fmt__$global_brand);
const $catch_content__unit = /*@__PURE__*/ _const("unit", ($scope) => $catch_content__fmt($scope, $fmt($scope)));
const $catch_content__setup__$global_unit = /*@__PURE__*/ _fill_global("__tests__/template.marko_2_$global_unit#0:6", ($scope) => $catch_content__unit($scope, $scope.$global.unit), "unit");
const $catch_content__setup = $catch_content__setup__$global_unit;
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<em> </em>", "D ", $catch_content__setup);
const $try_content__input_early = /*@__PURE__*/ _closure_get("input_early/4", ($scope) => _text($scope["#text/0"], $scope._.input_early ? boom("early") : "ok"), "__tests__/template.marko_1_input_early#0:3/subscribe");
const $try_content__setup = $try_content__input_early;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_early($scope, input.early);
const $input_early__closure = /*@__PURE__*/ _closure($try_content__input_early);
const $input_early = /*@__PURE__*/ _const("input_early", $input_early__closure);
const $fmt = /*@__PURE__*/ _register("__tests__/template.marko_2/fmt", ($scope) => (b) => b + $scope.unit);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
