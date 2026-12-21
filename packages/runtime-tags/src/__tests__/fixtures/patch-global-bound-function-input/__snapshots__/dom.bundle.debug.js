// tags/code-block.marko
const $template$1 = "<div> </div>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $pattern2 = ($scope, $pattern) => $highlight2($scope, $pattern.highlight);
const $input_text__OR__highlight = /*@__PURE__*/ _or_setup("__tests__/tags/code-block.marko/setup/input_text+highlight#2", 8, ($scope) => _html($scope, $scope.highlight($scope.input_text), "#text/0"));
const $highlight2 = /*@__PURE__*/ _const("highlight", $input_text__OR__highlight);
const $input_match__$global_theme = /*@__PURE__*/ _fill_global("__tests__/tags/code-block.marko/global/$global_theme#1", /*@__PURE__*/ _global_or(4, ($scope) => $pattern2($scope, { highlight: $highlight($scope) })), "theme");
const $input_match$1 = /*@__PURE__*/ _const("input_match", $input_match__$global_theme);
const $input_text = /*@__PURE__*/ _const("input_text", $input_text__OR__highlight);
const $input$1 = ($scope, input) => {
	$input_match$1($scope, input.match);
	$input_text($scope, input.text);
};
const $highlight = _bind_global(_filled_id("__tests__/tags/code-block.marko/fn/$highlight#0 input_match"), ($scope) => function(text) {
	return text.replace($scope.input_match, (m) => `<b class=${_debug_global_read($scope.$global, "theme")}>${m}</b>`);
}, "theme");
var code_block_default = /*@__PURE__*/ _template("__tests__/tags/code-block.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>edit</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l");
const $text = /*@__PURE__*/ _fill("__tests__/template.marko/fill/text#1", /*@__PURE__*/ _fill_let("text/5", ($scope) => $input_text($scope["#childScope/1"], $scope.text)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$text($scope, "xa");
}));
function $setup($scope) {
	$text($scope, "axbx");
	$setup__script($scope);
}
const $input_match = ($scope, input_match) => $input_match$1($scope["#childScope/1"], input_match);
const $input = ($scope, input) => $input_match($scope, input.match);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
