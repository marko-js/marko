// tags/sink.marko
const $template$2 = "<button class=call>call</button>";
const $walks$2 = " b";
const $setup$2 = ($_) => {};
const $input_fn__script = _script_patch("__tests__/tags/sink.marko_0_input_fn#3 input_fn", ($scope) => _debug_el_read($scope["#button/0"]).onclick = $scope.input_fn);
const $input_fn = /*@__PURE__*/ _const("input_fn", $input_fn__script);
const $input$2 = ($scope, input) => $input_fn($scope, input.fn);
var sink_default = /*@__PURE__*/ _template("__tests__/tags/sink.marko", $template$2, " b", 0, $input$2);

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content__OR__input_title = /*@__PURE__*/ _or(5, ($scope) => $dynamicTag($scope, $scope.input_content, ($_) => ({ fn: $fn($scope) })), "__tests__/tags/wrap.marko_0_input_content#3_input_title#4/setup");
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__OR__input_title);
const $input_title$1 = /*@__PURE__*/ _const("input_title", $input_content__OR__input_title);
const $input$1 = ($scope, input) => {
	$input_content($scope, input.content);
	$input_title$1($scope, input.title);
};
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_bind_resume("__tests__/tags/wrap.marko_0/fn input_title", $fn);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $wrap_content__$params = ($scope, $params2) => $input_fn($scope["#childScope/0"], $params2[0].fn);
const $wrap_content = _content_resume("__tests__/template.marko_1*content", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), 0, $wrap_content__$params);
function $setup($scope) {
	$input_content($scope["#childScope/0"], $wrap_content($scope));
}
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
