// tags/thrower.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
function $setup$1($scope) {
	$dynamicTag($scope, (() => {
		throw new Error("boom");
	})());
}
var thrower_default = /*@__PURE__*/ _template("__tests__/tags/thrower.marko", $template$1, "b%c", $setup$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<span>caught</span>");
const $try_content__show = /*@__PURE__*/ _show("#text/2", "#text/0");
const $try_content__input_show = /*@__PURE__*/ _closure_get("input_show/5", ($scope) => $try_content__show($scope, $scope._.input_show !== false), 0, "__tests__/template.marko_1_input_show#0:4/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_show($scope);
	$setup$1($scope["#childScope/1"]);
};
const $try = /*@__PURE__*/ _try("#text/0", /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!><!>`)($template$1), /*@__PURE__*/ ((_w0) => `b%b/${_w0}&%c`)("b%c"), $try_content__setup, 0, $catch_content);
const $portal = /*@__PURE__*/ _portal("#portal/1", "<div class=ok>ok</div>");
function $setup($scope) {
	$try($scope);
	$portal($scope, document.body);
}
const $input = ($scope, input) => $input_show($scope, input.show);
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
