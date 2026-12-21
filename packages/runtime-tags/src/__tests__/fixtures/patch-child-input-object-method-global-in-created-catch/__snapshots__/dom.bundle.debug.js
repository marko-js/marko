// tags/code-block.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $else_content__input_text__OR__highlight = /*@__PURE__*/ _or_setup("__tests__/tags/code-block.marko/setup/input_text+highlight#9", 1, ($scope) => _html($scope, $scope._.highlight($scope._.input_text), "#text/0"));
const $else_content__input_text = /*@__PURE__*/ _register("__tests__/tags/code-block.marko/setup/input_text#7", /*@__PURE__*/ _if_closure("#text/0", 1, $else_content__input_text__OR__highlight));
const $else_content__setup = ($scope) => {
	$else_content__input_text._($scope);
	$else_content__highlight._($scope);
};
const $else_content__highlight = /*@__PURE__*/ _register("__tests__/tags/code-block.marko/setup/highlight#8", /*@__PURE__*/ _if_closure("#text/0", 1, $else_content__input_text__OR__highlight));
const $if_content__input_text__OR__highlight = /*@__PURE__*/ _or_setup("__tests__/tags/code-block.marko/setup/input_text+highlight#5", 1, ($scope) => _html($scope, $scope._.highlight($scope._.input_text), "#text/0"));
const $if_content__input_text = /*@__PURE__*/ _register("__tests__/tags/code-block.marko/setup/input_text#3", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_text__OR__highlight));
const $if_content__setup = ($scope) => {
	$if_content__input_text._($scope);
	$if_content__highlight._($scope);
};
const $if_content__highlight = /*@__PURE__*/ _register("__tests__/tags/code-block.marko/setup/highlight#4", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_text__OR__highlight));
const $highlight2 = /*@__PURE__*/ _const("highlight", ($scope) => {
	$if_content__highlight($scope);
	$else_content__highlight($scope);
});
const $input_cursor__$global_theme = /*@__PURE__*/ _fill_global("__tests__/tags/code-block.marko/global/$global_theme#1", /*@__PURE__*/ _global_or(4, ($scope) => $highlight2($scope, $highlight($scope))), "theme");
const $input_cursor = /*@__PURE__*/ _const("input_cursor", $input_cursor__$global_theme);
const $if = /*@__PURE__*/ _if("#text/0", "<div> </div>", "D ", $if_content__setup, "<span> </span>", "D ", $else_content__setup);
const $input$1 = ($scope, input) => {
	$input_cursor($scope, input.cursor);
	$input_text($scope, input.text);
};
const $input_text = /*@__PURE__*/ _const("input_text", ($scope) => {
	$if($scope, $scope.input_text?.length > 2 ? 0 : 1);
	$if_content__input_text($scope);
	$else_content__input_text($scope);
});
const $highlight = _bind_global(_filled_id("__tests__/tags/code-block.marko/fn/$highlight#0 input_cursor"), ($scope) => function(text) {
	return text.replace($scope.input_cursor.test, (m) => `<b class=${_debug_global_read($scope.$global, "theme")}>${$scope.input_cursor.content((s) => s)}</b>`);
}, "theme");
var code_block_default = /*@__PURE__*/ _template("__tests__/tags/code-block.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $catch_content__setup = ($scope) => {
	$input_text($scope["#childScope/0"], "axbx");
	$input_cursor($scope["#childScope/0"], {
		test: /x/g,
		content: $cursor
	});
};
const $catch_content = _content_resume("__tests__/template.marko/content#2", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $catch_content__setup);
const $try_content__input_early = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_early#1", "input_early/4", ($scope) => _text($scope["#text/0"], $scope._.input_early ? boom("early") : "ok"));
const $try_content__setup = $try_content__input_early;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_early($scope, input.early);
const $input_early__closure = /*@__PURE__*/ _closure($try_content__input_early);
const $input_early = /*@__PURE__*/ _const("input_early", $input_early__closure);
const $cursor = /*@__PURE__*/ _register("__tests__/template.marko/fn/$cursor#0", function(h) {
	return h("cursor");
});
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
