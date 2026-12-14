// tags/code-block.marko
const $template$1 = "<div> </div>";
const $walks$1 = "D l";
const $input_text__OR__highlight = /*@__PURE__*/ _or(7, ($scope) => _html($scope, $scope.highlight($scope.input_text), "#text/0"), "__tests__/tags/code-block.marko_0_input_text#5_highlight#6/setup");
const $highlight2__script = _script_patch("__tests__/tags/code-block.marko_0_highlight#6 highlight", ($scope) => console.log($scope.highlight("x")));
const $highlight2 = /*@__PURE__*/ _const("highlight", ($scope) => {
	$input_text__OR__highlight($scope);
	$highlight2__script($scope);
});
const $input_match__$global_user = /*@__PURE__*/ _fill_global("__tests__/tags/code-block.marko_0_input_match#3_$global_user#6", ($scope) => $highlight2($scope, $highlight($scope)), 4, "user", "theme", _global_path);
const $input_match = /*@__PURE__*/ _const("input_match", $input_match__$global_user);
const $theme2__script = _script_patch("__tests__/tags/code-block.marko_0_theme#8 theme", ($scope) => console.log($scope.theme()));
const $theme2 = /*@__PURE__*/ _const("theme", $theme2__script);
const $setup__$global_user = /*@__PURE__*/ _fill_global("__tests__/tags/code-block.marko_0_$global_user#6", ($scope) => $theme2($scope, $theme($scope)), "user", "theme", _global_path);
const $locale2__script = _script_patch("__tests__/tags/code-block.marko_0_locale#9 locale", ($scope) => console.log($scope.locale()));
const $locale2 = /*@__PURE__*/ _const("locale", $locale2__script);
const $setup__$global_locale = /*@__PURE__*/ _fill_global("__tests__/tags/code-block.marko_0_$global_locale#10", ($scope) => $locale2($scope, $locale($scope)), "locale");
function $setup$1($scope) {
	$setup__$global_user($scope);
	$setup__$global_locale($scope);
}
const $input_text = /*@__PURE__*/ _const("input_text", $input_text__OR__highlight);
const $input = ($scope, input) => {
	$input_match($scope, input.match);
	$input_text($scope, input.text);
};
const $highlight = ($scope) => function(text) {
	return text.replace($scope.input_match, (m) => `<b class=${_debug_global_read($scope.$global, "user").theme}>${m}</b>`);
};
const $theme = ($scope) => function() {
	return $scope.$global.user.theme;
};
const $locale = ($scope) => function() {
	return $scope.$global.locale;
};
_bind_global("__tests__/tags/code-block.marko_0/highlight input_match", $highlight, "user", "theme", _global_path);
_bind_global("__tests__/tags/code-block.marko_0/theme", $theme, "user", "theme", _global_path);
_bind_global("__tests__/tags/code-block.marko_0/locale", $locale, "locale");
var code_block_default = /*@__PURE__*/ _template("__tests__/tags/code-block.marko", $template$1, "D l", $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>edit</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l");
const $text = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_text#2/fill", "text/2", ($scope) => $input_text($scope["#childScope/1"], $scope.text));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$text($scope, "xa");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$input_match($scope["#childScope/1"], /x/g);
	$text($scope, "axbx");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
