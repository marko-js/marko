// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $await_content__input_tint = /*@__PURE__*/ _closure_get_setup("__tests__/tags/holder.marko/subscribe/input_tint#0", "input_tint/7", ($scope) => _style_rule_item($scope["#style/0"], "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0", $scope._._.input_tint), ($scope) => $scope._._, "__tests__/tags/holder.marko/subscribers/input_tint#4", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_tint($scope);
	_style_shell($scope, "#style/0");
};
const $await_content__$params = ($scope, value) => _text($scope["#text/1"], value);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<style></style><p class=zAwait> </p>", " bD ", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_promise = /*@__PURE__*/ _register("__tests__/tags/holder.marko/setup/input_promise#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_promise)));
const $if_content__setup = ($scope) => {
	$if_content__input_promise._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show$1 = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_show$1($scope, input.show);
	$input_promise$1($scope, input.promise);
	$input_tint$1($scope, input.tint);
};
const $input_promise$1 = /*@__PURE__*/ _const("input_promise", $if_content__input_promise);
const $input_tint__closure = /*@__PURE__*/ _closure($await_content__input_tint);
const $input_tint$1 = /*@__PURE__*/ _const("input_tint", $input_tint__closure);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = ($_) => {};
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/0"], input_show);
const $input_promise = ($scope, input_promise) => $input_promise$1($scope["#childScope/0"], input_promise);
const $input_tint = ($scope, input_tint) => $input_tint$1($scope["#childScope/0"], input_tint);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_promise($scope, input.promise);
	$input_tint($scope, input.tint);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/v:holder.marko.css
var v_holder_marko_default = "\n      .zAwait { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0); }\n    ";
