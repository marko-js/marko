// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $tag_content = _content_resume("__tests__/tags/wrap.marko/content#0", "own");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $tag_content);
const $input_tag__OR__attrs = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/tag+attrs#1", 5, ($scope) => $dynamicTag($scope, $scope.tag, ($_) => $scope.attrs));
const $tag = /*@__PURE__*/ _const("tag", $input_tag__OR__attrs);
const $attrs = /*@__PURE__*/ _const("attrs", $input_tag__OR__attrs);
const $input$1 = ($scope, input) => {
	$attrs($scope, (({ tag, ...attrs }) => attrs)(input));
	$tag($scope, input.tag);
};
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = ($_) => {};
const $wrap_content = _content_resume("__tests__/template.marko/content#0", "caller");
const $input_tag = ($scope, input_tag) => $tag($scope["#childScope/0"], input_tag);
const $input_title = ($scope, input_title) => $attrs($scope["#childScope/0"], {
	title: input_title,
	content: $wrap_content($scope)
});
const $input = ($scope, input) => {
	$input_tag($scope, input.tag);
	$input_title($scope, input.title);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
