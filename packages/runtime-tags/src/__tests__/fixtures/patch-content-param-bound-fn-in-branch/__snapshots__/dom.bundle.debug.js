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
const $if_content__fn__script = _script_patch("__tests__/template.marko_2_fn#1:3 ^fn", ($scope) => _debug_el_read($scope["#button/0"]).onclick = $scope._.fn);
const $if_content__fn = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__fn__script, "__tests__/template.marko_2_fn#1:3/setup");
const $if_content__setup = $if_content__fn;
const $wrap_content__if = /*@__PURE__*/ _if("#text/0", "<button class=call>call</button>", " ", $if_content__setup);
const $wrap_content__fn = /*@__PURE__*/ _const("fn", ($scope) => {
	$wrap_content__if($scope, $scope.fn ? 0 : 1);
	$if_content__fn($scope);
});
const $wrap_content__$params = ($scope, $params2) => $wrap_content__fn($scope, $params2[0].fn);
const $wrap_content = _content_resume("__tests__/template.marko_1*content", "<!><!><!>", "b%", 0, $wrap_content__$params);
function $setup($scope) {
	$input_content($scope["#childScope/0"], $wrap_content($scope));
}
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
