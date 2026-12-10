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
var v_holder_marko_default = "\n        .zPending { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19pending-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0); }\n      ";

// tags/holder.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $placeholder_content = _content_resume("__tests__/tags/holder.marko_4*content", "loading");
const $await_content__input_tint = /*@__PURE__*/ _closure_get("input_tint/7", ($scope) => _style_rule_item($scope["#style/0"], "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19pending-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0", $scope._._._.input_tint), "__tests__/tags/holder.marko_3_input_tint#0:5/subscribe", ($scope) => $scope._._._, "__tests__/tags/holder.marko_0_input_tint#5/subscribers", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_tint($scope);
	_style_shell($scope, "#style/0");
};
const $await_content__$params = ($scope, value) => _text($scope["#text/1"], value);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<style></style><p class=zPending> </p>", " bD ", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get("input_promise/6", ($scope) => $try_content__await_promise($scope, $scope._._.input_promise), "__tests__/tags/holder.marko_2_input_promise#0:4/subscribe", ($scope) => $scope._._, "__tests__/tags/holder.marko_0_input_promise#4/subscribers", 0);
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $if_content__setup = $if_content__try;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_promise($scope, input.promise);
	$input_tint($scope, input.tint);
};
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
const $input_tint__closure = /*@__PURE__*/ _closure($await_content__input_tint);
const $input_tint = /*@__PURE__*/ _const("input_tint", $input_tint__closure);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template, "b%c", 0, $input);
