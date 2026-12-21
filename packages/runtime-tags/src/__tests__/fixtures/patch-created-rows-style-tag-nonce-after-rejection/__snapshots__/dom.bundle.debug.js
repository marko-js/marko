// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $for_content__input_tint = /*@__PURE__*/ _register("__tests__/tags/holder.marko/setup/input_tint#1", /*@__PURE__*/ _for_closure("#text/0", ($scope) => _style_rule_item($scope["#style/0"], "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19rows-19style-19tag-19nonce-19after-19rejection-1btags-1bholder-1amarko_0", $scope._.input_tint), 5));
const $for_content__setup = ($scope) => {
	$for_content__input_tint._($scope);
	_style_shell($scope, "#style/0");
	_text($scope["#text/1"], $scope["#LoopKey"]);
};
const $for = /*@__PURE__*/ _for_of("#text/0", "<style></style><p class=zFor> </p>", " bD ", $for_content__setup);
const $input_items$1 = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input$1 = ($scope, input) => {
	$input_items$1($scope, input.items);
	$input_tint$1($scope, input.tint);
};
const $input_tint$1 = /*@__PURE__*/ _const("input_tint", $for_content__input_tint);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)("b%c");
const $else_content__input_tint = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_tint#3", /*@__PURE__*/ _if_closure("#text/0", 1, ($scope) => _text($scope["#text/0"], $scope._.input_tint)));
const $else_content__setup = $else_content__input_tint;
const $if_content__input_tint = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_tint#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.input_tint)));
const $if_content__setup = $if_content__input_tint;
const $if = /*@__PURE__*/ _if("#text/0", "<i> </i>", "D ", $if_content__setup, "<u> </u>", "D ", $else_content__setup);
function $setup($scope) {
	$if($scope, globalThis.__STYLE_NONCE_BRANCH_MOVED__ ? 0 : 1);
}
const $input_items = ($scope, input_items) => $input_items$1($scope["#childScope/1"], input_items);
const $input_tint = /*@__PURE__*/ _const("input_tint", ($scope) => {
	$input_tint$1($scope["#childScope/1"], $scope.input_tint);
	$if_content__input_tint($scope);
	$else_content__input_tint($scope);
});
const $input = ($scope, input) => {
	$input_tint($scope, input.tint);
	$input_items($scope, input.items);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/v:holder.marko.css
var v_holder_marko_default = "\n    .zFor { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19rows-19style-19tag-19nonce-19after-19rejection-1btags-1bholder-1amarko_0); }\n  ";
