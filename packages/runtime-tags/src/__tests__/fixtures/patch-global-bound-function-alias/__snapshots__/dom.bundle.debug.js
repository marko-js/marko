// tags/code-block.marko
const $template$1 = "<div> </div>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $pattern2 = ($scope, $pattern) => $format($scope, { highlight: $pattern.highlight });
const $input_text__OR__format = /*@__PURE__*/ _or(9, ($scope) => _html($scope, $scope.format.highlight($scope.input_text), "#text/0"), "__tests__/tags/code-block.marko_0_input_text#5_format#8/setup");
const $format = /*@__PURE__*/ _const("format", $input_text__OR__format);
const $input_match__$global_theme = /*@__PURE__*/ _fill_global("__tests__/tags/code-block.marko_0_input_match#3_$global_theme#7", ($scope) => $pattern2($scope, { highlight: $highlight($scope) }), 4, "theme");
const $input_match = /*@__PURE__*/ _const("input_match", $input_match__$global_theme);
const $input_text = /*@__PURE__*/ _const("input_text", $input_text__OR__format);
const $input = ($scope, input) => {
	$input_match($scope, input.match);
	$input_text($scope, input.text);
};
const $highlight = ($scope) => function(text) {
	return text.replace($scope.input_match, (m) => `<b class=${_debug_global_read($scope.$global, "theme")}>${m}</b>`);
};
_bind_global("__tests__/tags/code-block.marko_0/highlight input_match", $highlight, "theme");
var code_block_default = /*@__PURE__*/ _template("__tests__/tags/code-block.marko", $template$1, "D l", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>edit</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l");
const $text = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_text#2/fill", "text/2", ($scope) => $input_text($scope["#childScope/1"], $scope.text));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$text($scope, "xa");
}));
function $setup($scope) {
	$input_match($scope["#childScope/1"], /x/g);
	$text($scope, "axbx");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
