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
const $Body_content__input_label = /*@__PURE__*/ _closure_get("input_label/6", ($scope) => _text($scope["#text/0"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:3/subscribe", 0, "__tests__/template.marko_0_input_label#3/subscribers", 0);
const $Body_content__setup = $Body_content__input_label;
const $Body_content = _content_resume("__tests__/template.marko_1*content", "<pre> </pre>", "D ", $Body_content__setup);
const $Body = ($scope, Body) => $input_content($scope["#childScope/0"], Body);
function $setup($scope) {
	$Body($scope, { content: $Body_content($scope) });
}
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_title($scope, input.title);
};
const $input_label__closure = /*@__PURE__*/ _closure($Body_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
