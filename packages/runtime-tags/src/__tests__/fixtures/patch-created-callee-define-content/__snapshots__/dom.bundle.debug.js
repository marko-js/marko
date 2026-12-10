// tags/forward-if.marko
const $Inner_content__walks = "b%c";
const $Inner_content__template = "<!><!><!>";
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $if_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope._;
	$Inner_content__setup($scope["#childScope/0"]);
};
const $Inner_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Inner_content__input_content = /*@__PURE__*/ _closure_get("input_content/5", ($scope) => $Inner_content__dynamicTag($scope, $scope._.input_content), "__tests__/tags/forward-if.marko_1_input_content#0:3/subscribe", 0, "__tests__/tags/forward-if.marko_0_input_content#3/subscribers", 0);
const $Inner_content__setup = $Inner_content__input_content;
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Inner_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Inner_content__walks), $if_content__setup);
const $input_show$1 = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_content($scope, input.content);
	$input_show$1($scope, input.show);
};
const $input_content__closure = /*@__PURE__*/ _closure($Inner_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
var forward_if_default = /*@__PURE__*/ _template("__tests__/tags/forward-if.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $forwardif_content = _content_resume("__tests__/template.marko_1*content", "<em>static</em>");
function $setup($scope) {
	$input_content($scope["#childScope/0"], $forwardif_content($scope));
}
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/0"], input_show);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
