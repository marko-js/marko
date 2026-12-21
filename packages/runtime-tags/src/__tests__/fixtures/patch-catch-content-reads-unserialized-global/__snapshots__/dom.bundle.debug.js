// tags/wrapper.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom() {
	throw new Error("boom");
}
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrapper.marko/subscribe/input_fail#3", "input_fail/8", ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom() : "ok"));
const $try_content__setup = $try_content__input_fail;
const $catch_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $catch_content__input_fallback = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrapper.marko/subscribe/input_fallback#1", "input_fallback/6", ($scope) => $catch_content__dynamicTag($scope, $scope._.input_fallback), 0, "__tests__/tags/wrapper.marko/subscribers/input_fallback#4", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_fallback($scope);
	$catch_content__input_content($scope);
};
const $catch_content__dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/1");
const $catch_content__input_content = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrapper.marko/subscribe/input_content#2", "input_content/7", ($scope) => $catch_content__dynamicTag2($scope, $scope._.input_content), 0, "__tests__/tags/wrapper.marko/subscribers/input_content#5", 0);
const $catch_content = _content_resume("__tests__/tags/wrapper.marko/content#0", "<!><!><!><!>", "b%b%", $catch_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => {
	$input_fallback($scope, input.fallback);
	$input_content($scope, input.content);
	$input_fail$1($scope, input.fail);
};
const $input_fallback__closure = /*@__PURE__*/ _closure($catch_content__input_fallback);
const $input_fallback = /*@__PURE__*/ _const("input_fallback", $input_fallback__closure);
const $input_content__closure = /*@__PURE__*/ _closure($catch_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail$1 = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var wrapper_default = /*@__PURE__*/ _template("__tests__/tags/wrapper.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $fallback_content__setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_label#3", ($scope) => _text($scope["#text/0"], $scope.$global.label), "label");
const $fallback_content__setup = $fallback_content__setup__$global_label;
const $fallback_content = _content_resume("__tests__/template.marko/content#1", "<em> </em>", "D ", $fallback_content__setup);
const $wrapper_content__setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_label#2", ($scope) => _text($scope["#text/0"], $scope.$global.label), "label");
const $wrapper_content__setup = $wrapper_content__setup__$global_label;
const $wrapper_content = _content_resume("__tests__/template.marko/content#0", "<b> </b>", "D ", $wrapper_content__setup);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_fallback($scope["#childScope/0"], attrTag({ content: $fallback_content($scope) }));
	$input_content($scope["#childScope/0"], $wrapper_content($scope));
}
const $input_fail = ($scope, input_fail) => $input_fail$1($scope["#childScope/0"], input_fail);
const $input = ($scope, input) => $input_fail($scope, input.fail);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
