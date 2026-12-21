// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_as__OR__input_href__OR__input_content = /*@__PURE__*/ _or_setup("__tests__/tags/holder.marko/setup/input_as+input_href+input_content#0", 6, ($scope) => $dynamicTag($scope, $scope.input_as || "a", ($_) => ({
	href: $scope.input_href,
	content: $scope.input_content
})), 2);
const $input_as = /*@__PURE__*/ _const("input_as", $input_as__OR__input_href__OR__input_content);
const $input_href$1 = /*@__PURE__*/ _const("input_href", $input_as__OR__input_href__OR__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_as__OR__input_href__OR__input_content);
const $input$1 = ($scope, input) => {
	$input_as($scope, input.as);
	$input_href$1($scope, input.href);
	$input_content($scope, input.content);
};
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $holder_content = _content_resume("__tests__/template.marko/content#0", "<p>body</p>");
function $setup($scope) {
	$input_content($scope["#childScope/0"], $holder_content($scope));
	$input_as($scope["#childScope/0"]);
}
const $input_href = ($scope, input_href) => $input_href$1($scope["#childScope/0"], input_href);
const $input = ($scope, input) => $input_href($scope, input.href);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
