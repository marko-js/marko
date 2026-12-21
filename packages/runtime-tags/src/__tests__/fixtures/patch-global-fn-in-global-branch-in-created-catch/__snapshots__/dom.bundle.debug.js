// tags/fmt-view.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input__$global_brand = /*@__PURE__*/ _fill_global("__tests__/tags/fmt-view.marko/global/$global_brand#0", /*@__PURE__*/ _global_or(3, ($scope) => _text($scope["#text/0"], $scope.input.fn(_debug_global_read($scope.$global, "brand")))), "brand");
const $input$1 = /*@__PURE__*/ _const("input", $input__$global_brand);
var fmt_view_default = /*@__PURE__*/ _template("__tests__/tags/fmt-view.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $if_content__fmt = /*@__PURE__*/ _register("__tests__/template.marko/setup/fmt#7", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input$1($scope["#childScope/0"], { fn: $scope._.fmt })));
const $if_content__setup = $if_content__fmt;
const $catch_content__fmt = /*@__PURE__*/ _const("fmt", $if_content__fmt);
const $catch_content__unit = /*@__PURE__*/ _const("unit", ($scope) => $catch_content__fmt($scope, $fmt($scope)));
const $catch_content__setup__$global_unit = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_unit#4", ($scope) => $catch_content__unit($scope, $scope.$global.unit), "unit");
const $catch_content__if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $if_content__setup);
const $catch_content__setup__$global_show = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_show#5", ($scope) => $catch_content__if($scope, $scope.$global.show ? 0 : 1), "show");
const $catch_content__setup = ($scope) => {
	$catch_content__setup__$global_unit($scope);
	$catch_content__setup__$global_show($scope);
};
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<!><!><!>", "b%", $catch_content__setup);
const $try_content__input_early = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_early#1", "input_early/4", ($scope) => _text($scope["#text/0"], $scope._.input_early ? boom("early") : "ok"));
const $try_content__setup = $try_content__input_early;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_early($scope, input.early);
const $input_early__closure = /*@__PURE__*/ _closure($try_content__input_early);
const $input_early = /*@__PURE__*/ _const("input_early", $input_early__closure);
const $fmt = /*@__PURE__*/ _register("__tests__/template.marko/fn/$fmt#0", ($scope) => (b) => b + $scope.unit);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
