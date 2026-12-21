// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
const $outer_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<span>static</span>");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_content($scope["#childScope/0"], $outer_content($scope));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/inner.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content$1 = $dynamicTag;
const $input$1 = ($scope, input) => $input_content$1($scope, input.content);
var inner_default = /*@__PURE__*/ _template("__tests__/tags/inner.marko", $template$1, "b%c", 0, $input$1);

// tags/outer.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $inner_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $inner_content__input_content = /*@__PURE__*/ _closure_get("input_content/4", ($scope) => $inner_content__dynamicTag($scope, $scope._.input_content), 0, "__tests__/tags/outer.marko/subscribe/input_content#2");
const $inner_content__setup__script = _script("__tests__/tags/outer.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	this.doThing();
}));
const $inner_content__setup = ($scope) => {
	$inner_content__input_content($scope);
	$inner_content__setup__script($scope);
};
const $inner_content = /*@__PURE__*/ _content("__tests__/tags/outer.marko/content#0", "<button>click</button><!><!>", " b%", $inner_content__setup);
function $setup($scope) {
	$input_content_direct($scope["#childScope/0"], $inner_content($scope));
}
const $input = ($scope, input) => $input_content($scope, input.content);
const $input_content__closure = /*@__PURE__*/ _closure($inner_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
var outer_default = /*@__PURE__*/ _template("__tests__/tags/outer.marko", $template, $walks, $setup, $input);
