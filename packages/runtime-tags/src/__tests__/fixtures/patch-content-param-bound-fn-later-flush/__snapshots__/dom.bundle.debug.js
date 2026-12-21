// tags/sink.marko
const $template$2 = "<button class=call>call</button>";
const $walks$2 = " b";
const $setup$2 = ($_) => {};
const $input_fn__script = _script_patch(_filled_id("__tests__/tags/sink.marko/effect/input_fn#0 input_fn"), ($scope) => _debug_el_read($scope["#button/0"]).onclick = $scope.input_fn);
const $input_fn = /*@__PURE__*/ _const("input_fn", $input_fn__script);
const $input$2 = ($scope, input) => $input_fn($scope, input.fn);
var sink_default = /*@__PURE__*/ _template("__tests__/tags/sink.marko", $template$2, " b", 0, $input$2);

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content__OR__input_title__OR__input_promise = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_content+input_title+input_promise#1", 6, ($scope) => $dynamicTag($scope, $scope.input_content, ($_) => ({
	fn: $fn($scope),
	promise: $scope.input_promise
})), 2);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__OR__input_title__OR__input_promise);
const $input_title$1 = /*@__PURE__*/ _const("input_title", $input_content__OR__input_title__OR__input_promise);
const $input_promise$1 = /*@__PURE__*/ _const("input_promise", $input_content__OR__input_title__OR__input_promise);
const $input$1 = ($scope, input) => {
	$input_content($scope, input.content);
	$input_title$1($scope, input.title);
	$input_promise$1($scope, input.promise);
};
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/tags/wrap.marko/fn/$fn#0 input_title")] = $fn;
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $placeholder_content = _content_resume("__tests__/template.marko/content#3", "loading");
const $await_content__fn = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/fn#2", "fn/5", ($scope) => $input_fn($scope["#childScope/1"], $scope._._.fn), ($scope) => $scope._._);
const $await_content__setup = $await_content__fn;
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $await_content = /*@__PURE__*/ _await_content("#text/0", /*@__PURE__*/ ((_w0) => `<p> </p>${_w0}`)($template$2), /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)(" b"), $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/promise#1", "promise/6", ($scope) => $try_content__await_promise($scope, $scope._.promise));
const $try_content__setup = ($scope) => {
	$try_content__promise($scope);
	$await_content($scope);
};
const $wrap_content__try = /*@__PURE__*/ _try_resume("__tests__/template.marko/shell#4", "#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $wrap_content__setup = $wrap_content__try;
const $wrap_content__$params = ($scope, $params2) => {
	$wrap_content__fn($scope, $params2[0].fn);
	$wrap_content__promise($scope, $params2[0].promise);
};
const $wrap_content__fn__closure = /*@__PURE__*/ _closure($await_content__fn);
const $wrap_content__fn = /*@__PURE__*/ _const("fn", $wrap_content__fn__closure);
const $wrap_content__promise__closure = /*@__PURE__*/ _closure($try_content__promise);
const $wrap_content__promise = /*@__PURE__*/ _const("promise", $wrap_content__promise__closure);
const $wrap_content = _content_resume("__tests__/template.marko/content#0", "<!><!><!>", "b%", $wrap_content__setup, $wrap_content__$params);
function $setup($scope) {
	$input_content($scope["#childScope/0"], $wrap_content($scope));
}
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input_promise = ($scope, input_promise) => $input_promise$1($scope["#childScope/0"], input_promise);
const $input = ($scope, input) => {
	$input_title($scope, input.title);
	$input_promise($scope, input.promise);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
