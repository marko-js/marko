// tags/styled.marko
const $template$2 = "<style></style><div class=zChild></div>";
const $walks$2 = " c";
function $setup$2($scope) {
	_style_shell($scope, "#style/0");
}
const $input_tint$2 = /*@__PURE__*/ _const("input_tint", ($scope) => _style_rule_item($scope["#style/0"], "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19rows-19child-19style-19tag-19nonce-1btags-1bstyled-1amarko_0", $scope.input_tint));
const $input$2 = ($scope, input) => $input_tint$2($scope, input.tint);
var styled_default = /*@__PURE__*/ _template("__tests__/tags/styled.marko", $template$2, " c", $setup$2, $input$2);

// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $for_content__input_tint = /*@__PURE__*/ _register("__tests__/tags/holder.marko/setup/input_tint#1", /*@__PURE__*/ _for_closure("#text/0", ($scope) => $input_tint$2($scope["#childScope/0"], $scope._.input_tint), 5));
const $for_content__setup = ($scope) => {
	$for_content__input_tint._($scope);
	$setup$2($scope["#childScope/0"]);
	_text($scope["#text/1"], $scope["#LoopKey"]);
};
const $for = /*@__PURE__*/ _for_of("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<p> </p>`)($template$2), /*@__PURE__*/ ((_w0) => `/${_w0}&D l`)(" c"), $for_content__setup);
const $input_items$1 = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input$1 = ($scope, input) => {
	$input_items$1($scope, input.items);
	$input_tint$1($scope, input.tint);
};
const $input_tint$1 = /*@__PURE__*/ _const("input_tint", $for_content__input_tint);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = ($_) => {};
const $input_items = ($scope, input_items) => $input_items$1($scope["#childScope/0"], input_items);
const $input_tint = ($scope, input_tint) => $input_tint$1($scope["#childScope/0"], input_tint);
const $input = ($scope, input) => {
	$input_items($scope, input.items);
	$input_tint($scope, input.tint);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/v:styled.marko.css
var v_styled_marko_default = "\n  .zChild { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19rows-19child-19style-19tag-19nonce-1btags-1bstyled-1amarko_0); }\n";
