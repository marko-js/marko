// tags/code-block.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $else_content__input_text__OR__highlight = /*@__PURE__*/ _or(1, ($scope) => _html($scope, $scope._.highlight($scope._.input_text), "#text/0"), "__tests__/tags/code-block.marko_2_input_text#0:5_highlight#0:7/setup");
const $else_content__input_text = /*@__PURE__*/ _if_closure("#text/0", 1, $else_content__input_text__OR__highlight, "__tests__/tags/code-block.marko_2_input_text#0:5/setup");
const $else_content__setup = ($scope) => {
	$else_content__input_text._($scope);
	$else_content__highlight._($scope);
};
const $else_content__highlight = /*@__PURE__*/ _if_closure("#text/0", 1, $else_content__input_text__OR__highlight, "__tests__/tags/code-block.marko_2_highlight#0:7/setup");
const $if_content__input_text__OR__highlight = /*@__PURE__*/ _or(1, ($scope) => _html($scope, $scope._.highlight($scope._.input_text), "#text/0"), "__tests__/tags/code-block.marko_1_input_text#0:5_highlight#0:7/setup");
const $if_content__input_text = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_text__OR__highlight, "__tests__/tags/code-block.marko_1_input_text#0:5/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_text._($scope);
	$if_content__highlight._($scope);
};
const $if_content__highlight = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_text__OR__highlight, "__tests__/tags/code-block.marko_1_highlight#0:7/setup");
const $highlight2 = /*@__PURE__*/ _const("highlight", ($scope) => {
	$if_content__highlight($scope);
	$else_content__highlight($scope);
});
const $input_cursor__$global_theme = /*@__PURE__*/ _fill_global("__tests__/tags/code-block.marko_0_input_cursor#3_$global_theme#8", ($scope) => $highlight2($scope, $highlight($scope)), 4, "theme");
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
const $highlight = ($scope) => function(text) {
	return text.replace($scope.input_cursor.test, (m) => `<b class=${_debug_global_read($scope.$global, "theme")}>${$scope.input_cursor.content((s) => s)}</b>`);
};
_bind_global("__tests__/tags/code-block.marko_0/highlight input_cursor", $highlight, "theme");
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
const $catch_content = _content_resume("__tests__/template.marko_2*content", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $catch_content__setup);
const $try_content__input_early = /*@__PURE__*/ _closure_get("input_early/4", ($scope) => _text($scope["#text/0"], $scope._.input_early ? boom("early") : "ok"), "__tests__/template.marko_1_input_early#0:3/subscribe");
const $try_content__setup = $try_content__input_early;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_early($scope, input.early);
const $input_early__closure = /*@__PURE__*/ _closure($try_content__input_early);
const $input_early = /*@__PURE__*/ _const("input_early", $input_early__closure);
const $cursor = /*@__PURE__*/ _register("__tests__/template.marko_2/cursor", function(h) {
	return h("cursor");
});
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
