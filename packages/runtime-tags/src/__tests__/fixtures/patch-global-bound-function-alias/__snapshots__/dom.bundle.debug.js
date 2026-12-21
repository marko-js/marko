// tags/code-block.marko
const $template$1 = "<div> </div>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $pattern2 = ($scope, $pattern) => $format($scope, { highlight: $pattern.highlight });
const $input_text__OR__format = /*@__PURE__*/ _or_setup("__tests__/tags/code-block.marko/setup/input_text+format#2", 9, ($scope) => _html($scope, $scope.format.highlight($scope.input_text), "#text/0"));
const $format = /*@__PURE__*/ _const("format", $input_text__OR__format);
const $input_match__$global_theme = /*@__PURE__*/ _fill_global("__tests__/tags/code-block.marko/global/$global_theme#1", /*@__PURE__*/ _global_or(4, ($scope) => $pattern2($scope, { highlight: $highlight($scope) })), "theme");
const $input_match = /*@__PURE__*/ _const("input_match", $input_match__$global_theme);
const $input_text = /*@__PURE__*/ _const("input_text", $input_text__OR__format);
const $input = ($scope, input) => {
	$input_match($scope, input.match);
	$input_text($scope, input.text);
};
const $highlight = _bind_global(_filled_id("__tests__/tags/code-block.marko/fn/$highlight#0 input_match"), ($scope) => function(text) {
	return text.replace($scope.input_match, (m) => `<b class=${_debug_global_read($scope.$global, "theme")}>${m}</b>`);
}, "theme");
var code_block_default = /*@__PURE__*/ _template("__tests__/tags/code-block.marko", $template$1, "D l", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>edit</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l");
const $text = /*@__PURE__*/ _fill("__tests__/template.marko/fill/text#1", /*@__PURE__*/ _fill_let("text/2", ($scope) => $input_text($scope["#childScope/1"], $scope.text)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$text($scope, "xa");
}));
function $setup($scope) {
	$input_match($scope["#childScope/1"], /x/g);
	$text($scope, "axbx");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
