// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content__OR__input_opts = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_content+input_opts#0", 5, ($scope) => $dynamicTag($scope, $scope.input_content, ($_) => ({ opts: $scope.input_opts })));
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__OR__input_opts);
const $input_opts = /*@__PURE__*/ _const("input_opts", $input_content__OR__input_opts);
const $input$1 = ($scope, input) => {
	$input_content($scope, input.content);
	$input_opts($scope, input.opts);
};
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $wrap_content__$params = ($scope, $params2) => $wrap_content__dynamicTag($scope, $params2[0].opts?.body);
const $wrap_content = /*@__PURE__*/ _content("__tests__/template.marko/content#3", "<!><!><!>", "b%", 0, $wrap_content__$params);
const $Shown_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/5", ($scope) => _text($scope["#text/1"], $scope._.input_title));
const $Shown_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	document.getElementById("out").textContent = "v:" + $scope._.input_title;
}));
const $Shown_content__setup = ($scope) => {
	$Shown_content__input_title($scope);
	$Shown_content__setup__script($scope);
};
const $Shown_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<button class=call> </button>", " D ", $Shown_content__setup);
const $Shown = ($scope, Shown) => $input_opts($scope["#childScope/0"], { body: Shown });
function $setup($scope) {
	$input_content($scope["#childScope/0"], $wrap_content($scope));
	$Shown($scope, { content: $Shown_content($scope) });
}
const $input = ($scope, input) => $input_title($scope, input.title);
const $input_title__closure = /*@__PURE__*/ _closure($Shown_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
