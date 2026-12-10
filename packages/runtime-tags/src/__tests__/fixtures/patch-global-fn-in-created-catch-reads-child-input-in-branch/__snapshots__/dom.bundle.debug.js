// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $if_content__fmt__$global_brand = /*@__PURE__*/ _fill_global("__tests__/tags/panel.marko_1_fmt#0:5_$global_brand#0:8", ($scope) => _text($scope["#text/0"], $scope._.fmt(_debug_global_read($scope.$global, "brand"))), 1, "brand");
const $if_content__fmt = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__fmt__$global_brand, "__tests__/tags/panel.marko_1_fmt#0:5/setup");
const $if_content__setup = $if_content__fmt;
const $fmt2 = /*@__PURE__*/ _const("fmt", $if_content__fmt);
const $input_unit = /*@__PURE__*/ _const("input_unit", ($scope) => $fmt2($scope, $fmt($scope)));
const $if = /*@__PURE__*/ _if("#text/0", "<em> </em>", "D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_unit($scope, input.unit);
	$input_show($scope, input.show);
};
const $fmt = ($scope) => (b) => b + $scope.input_unit;
_bind_resume("__tests__/tags/panel.marko_0/fmt input_unit", $fmt);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $catch_content__setup = ($scope) => {
	$input_unit($scope["#childScope/0"], "km");
	$input_show($scope["#childScope/0"], true);
};
const $catch_content = _content_resume("__tests__/template.marko_2*content", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $catch_content__setup);
const $try_content__input_early = /*@__PURE__*/ _closure_get("input_early/4", ($scope) => _text($scope["#text/0"], $scope._.input_early ? boom("early") : "ok"), "__tests__/template.marko_1_input_early#0:3/subscribe");
const $try_content__setup = $try_content__input_early;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_early($scope, input.early);
const $input_early__closure = /*@__PURE__*/ _closure($try_content__input_early);
const $input_early = /*@__PURE__*/ _const("input_early", $input_early__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
