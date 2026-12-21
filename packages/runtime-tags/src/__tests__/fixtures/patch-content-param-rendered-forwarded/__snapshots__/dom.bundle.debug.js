// tags/wrap.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content__OR__input_body = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_content+input_body#0", 5, ($scope) => $dynamicTag($scope, $scope.input_content, ($_) => ({ body: $scope.input_body })));
const $input_content$1 = /*@__PURE__*/ _const("input_content", $input_content__OR__input_body);
const $input_body = /*@__PURE__*/ _const("input_body", $input_content__OR__input_body);
const $input$2 = ($scope, input) => {
	$input_content$1($scope, input.content);
	$input_body($scope, input.body);
};
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$2, "b%c", 0, $input$2);

// tags/mid.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $wrap_content__$params = ($scope, $params2) => $wrap_content__dynamicTag($scope, $params2[0].body);
const $wrap_content = _content_resume("__tests__/tags/mid.marko/content#0", "<!><!><!>", "b%", 0, $wrap_content__$params);
function $setup$1($scope) {
	$input_content$1($scope["#childScope/0"], $wrap_content($scope));
}
const $input_content = ($scope, input_content) => $input_body($scope["#childScope/0"], input_content);
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var mid_default = /*@__PURE__*/ _template("__tests__/tags/mid.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
const $mid_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/4", ($scope) => _text($scope["#text/1"], $scope._.input_title));
const $mid_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	document.getElementById("out").textContent = "v:" + $scope._.input_title;
}));
const $mid_content__setup = ($scope) => {
	$mid_content__input_title($scope);
	$mid_content__setup__script($scope);
};
const $mid_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<button class=call> </button>", " D ", $mid_content__setup);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_content($scope["#childScope/0"], $mid_content($scope));
}
const $input = ($scope, input) => $input_title($scope, input.title);
const $input_title__closure = /*@__PURE__*/ _closure($mid_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
