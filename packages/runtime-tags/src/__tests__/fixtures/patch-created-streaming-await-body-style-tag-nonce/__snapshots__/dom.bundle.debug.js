// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_items = ($scope, input_items) => $input_items$1($scope["#childScope/0"], input_items);
const $input_tint = ($scope, input_tint) => $input_tint$1($scope["#childScope/0"], input_tint);
const $input = ($scope, input) => {
	$input_items($scope, input.items);
	$input_tint($scope, input.tint);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/v:holder.marko.css
var v_holder_marko_default = "\n          .zStream { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19streaming-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0); }\n        ";

// tags/holder.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $placeholder_content = _content_resume("__tests__/tags/holder.marko/content#2", "loading");
const $await_content__input_tint = /*@__PURE__*/ _closure_get_setup("__tests__/tags/holder.marko/subscribe/input_tint#1", "input_tint/6", ($scope) => _style_rule_item($scope["#style/0"], "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19streaming-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0", $scope._._._.input_tint), ($scope) => $scope._._._, "__tests__/tags/holder.marko/subscribers/input_tint#6", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_tint($scope);
	_style_shell($scope, "#style/0");
};
const $await_content__$params = ($scope, value) => _text($scope["#text/1"], value);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<style></style><p class=zStream> </p>", " bD ", $await_content__setup);
const $for_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $for_content__setup = $await_content;
const $for_content__$params = ($scope, item) => $for_content__await_promise($scope, item?.promise);
const $try_content__for = /*@__PURE__*/ _for_of("#section/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $try_content__input_items = /*@__PURE__*/ _closure_get_setup("__tests__/tags/holder.marko/subscribe/input_items#0", "input_items/5", ($scope) => $try_content__for($scope, [$scope._.input_items, "id"]));
const $try_content__setup = $try_content__input_items;
const $try = /*@__PURE__*/ _try("#text/0", "<section></section>", " ", $try_content__setup, $placeholder_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_items($scope, input.items);
	$input_tint($scope, input.tint);
};
const $input_items__closure = /*@__PURE__*/ _closure($try_content__input_items);
const $input_items = /*@__PURE__*/ _const("input_items", $input_items__closure);
const $input_tint__closure = /*@__PURE__*/ _closure($await_content__input_tint);
const $input_tint = /*@__PURE__*/ _const("input_tint", $input_tint__closure);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template, "b%c", $setup, $input);
