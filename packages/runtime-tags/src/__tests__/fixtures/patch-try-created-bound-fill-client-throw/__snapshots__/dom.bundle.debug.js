// tags/outer.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(message) {
	throw new Error(message);
}
const $if_content2__setup = ($scope) => _text($scope["#text/0"], boom("bound fill"));
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/tags/outer.marko/content#2", "<b> </b>", "D ", 0, $catch_content__$params);
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content2__setup);
const $if_content__content = _fill_resume("__tests__/tags/outer.marko/fill/content#5", /*@__PURE__*/ _fill_let("content/1", ($scope) => $if_content__if($scope, $scope.content ? 0 : 1)));
const $if_content__input_content = /*@__PURE__*/ _closure_get_setup("__tests__/tags/outer.marko/subscribe/input_content#1", "input_content/6", ($scope) => $if_content__content($scope, $scope._._.input_content), ($scope) => $scope._._, "__tests__/tags/outer.marko/subscribers/input_content#6", 0);
const $if_content__setup = $if_content__input_content;
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $try_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/tags/outer.marko/subscribe/input_show#0", "input_show/5", ($scope) => $try_content__if($scope, $scope._.input_show ? 0 : 1));
const $try_content__setup = $try_content__input_show;
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => {
	$input_show$1($scope, input.show);
	$input_content($scope, input.content);
};
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show$1 = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_content__closure = /*@__PURE__*/ _closure($if_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
var outer_default = /*@__PURE__*/ _template("__tests__/tags/outer.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $outer_content = _content_resume("__tests__/template.marko/content#0", "<em>content</em>");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_content($scope["#childScope/0"], $outer_content($scope));
}
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/0"], input_show);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
