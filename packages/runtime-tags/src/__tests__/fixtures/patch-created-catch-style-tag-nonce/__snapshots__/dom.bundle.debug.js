// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_fail = ($scope, input_fail) => $input_fail$1($scope["#childScope/0"], input_fail);
const $input_tint = ($scope, input_tint) => $input_tint$1($scope["#childScope/0"], input_tint);
const $input = ($scope, input) => {
	$input_fail($scope, input.fail);
	$input_tint($scope, input.tint);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/v:holder.marko.css
var v_holder_marko_default = "\n      .zCatch { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19catch-19style-19tag-19nonce-1btags-1bholder-1amarko_0); }\n    ";

// tags/holder.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/tags/holder.marko/subscribe/input_fail#2", "input_fail/6", ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom() : "ok"));
const $try_content__setup = $try_content__input_fail;
const $catch_content__input_tint = /*@__PURE__*/ _closure_get_setup("__tests__/tags/holder.marko/subscribe/input_tint#1", "input_tint/5", ($scope) => _style_rule_item($scope["#style/0"], "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19catch-19style-19tag-19nonce-1btags-1bholder-1amarko_0", $scope._.input_tint), 0, "__tests__/tags/holder.marko/subscribers/input_tint#3", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_tint($scope);
	_style_shell($scope, "#style/0");
};
const $catch_content = _content_resume("__tests__/tags/holder.marko/content#0", "<style></style><div class=zCatch></div>", " ", $catch_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_tint($scope, input.tint);
	$input_fail($scope, input.fail);
};
const $input_tint__closure = /*@__PURE__*/ _closure($catch_content__input_tint);
const $input_tint = /*@__PURE__*/ _const("input_tint", $input_tint__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template, "b%c", $setup, $input);
