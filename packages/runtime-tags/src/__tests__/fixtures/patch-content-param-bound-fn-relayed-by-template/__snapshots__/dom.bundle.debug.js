// tags/inner.marko
const $template$3 = "<!><!><!>";
const $walks$3 = "b%c";
const $setup$3 = ($_) => {};
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content__OR__input_fn = /*@__PURE__*/ _or_setup("__tests__/tags/inner.marko/setup/input_content+input_fn#0", 5, ($scope) => $dynamicTag$1($scope, $scope.input_content, ($_) => ({ held: $scope.input_fn })));
const $input_content$1 = /*@__PURE__*/ _const("input_content", $input_content__OR__input_fn);
const $input_fn$1 = /*@__PURE__*/ _const("input_fn", $input_content__OR__input_fn);
const $input$3 = ($scope, input) => {
	$input_content$1($scope, input.content);
	$input_fn$1($scope, input.fn);
};
var inner_default = /*@__PURE__*/ _template("__tests__/tags/inner.marko", $template$3, "b%c", 0, $input$3);

// tags/mid.marko
const $template$2 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$3);
const $walks$2 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $inner_content__held__script = _script_patch(_filled_id("__tests__/tags/mid.marko/effect/held#1 held"), ($scope) => _debug_el_read($scope["#button/0"]).onclick = $scope.held);
const $inner_content__held = /*@__PURE__*/ _const("held", $inner_content__held__script);
const $inner_content__$params = ($scope, $params2) => $inner_content__held($scope, $params2[0].held);
const $inner_content = _content_resume("__tests__/tags/mid.marko/content#0", "<button class=call>call</button>", " ", 0, $inner_content__$params);
function $setup$2($scope) {
	$input_content$1($scope["#childScope/0"], $inner_content($scope));
}
const $input_fn = ($scope, input_fn) => $input_fn$1($scope["#childScope/0"], input_fn);
const $input$2 = ($scope, input) => $input_fn($scope, input.fn);
var mid_default = /*@__PURE__*/ _template("__tests__/tags/mid.marko", $template$2, $walks$2, $setup$2, $input$2);

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content__OR__input_title = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_content+input_title#1", 5, ($scope) => $dynamicTag($scope, $scope.input_content, ($_) => ({ fn: $fn($scope) })));
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__OR__input_title);
const $input_title$1 = /*@__PURE__*/ _const("input_title", $input_content__OR__input_title);
const $input$1 = ($scope, input) => {
	$input_content($scope, input.content);
	$input_title$1($scope, input.title);
};
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/tags/wrap.marko/fn/$fn#0 input_title")] = $fn;
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $wrap_content__setup = ($scope) => $setup$2($scope["#childScope/0"]);
const $wrap_content__$params = ($scope, $params2) => $input_fn($scope["#childScope/0"], $params2[0].fn);
const $wrap_content = _content_resume("__tests__/template.marko/content#0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$2), $wrap_content__setup, $wrap_content__$params);
function $setup($scope) {
	$input_content($scope["#childScope/0"], $wrap_content($scope));
}
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
