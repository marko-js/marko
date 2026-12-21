// tags/code-block.marko
const $template$1 = "<div> </div>";
const $walks$1 = "D l";
const $input_text__OR__highlight = /*@__PURE__*/ _or_setup("__tests__/tags/code-block.marko/setup/input_text+highlight#9", 7, ($scope) => _html($scope, $scope.highlight($scope.input_text), "#text/0"));
const $highlight2__script = _script_patch(_filled_id("__tests__/tags/code-block.marko/effect/highlight#5 highlight"), ($scope) => console.log($scope.highlight("x")));
const $highlight2 = /*@__PURE__*/ _const("highlight", ($scope) => {
	$input_text__OR__highlight($scope);
	$highlight2__script($scope);
});
const $input_match__$global_user = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/tags/code-block.marko/global/$global_user#6"), /*@__PURE__*/ _global_or(4, ($scope) => $highlight2($scope, $highlight($scope))), "user", "theme", 0);
const $input_match = /*@__PURE__*/ _const("input_match", $input_match__$global_user);
const $theme2__script = _script_patch(_filled_id("__tests__/tags/code-block.marko/effect/theme#4 theme"), ($scope) => console.log($scope.theme()));
const $theme2 = /*@__PURE__*/ _const("theme", $theme2__script);
const $setup__$global_user = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/tags/code-block.marko/global/$global_user#7"), ($scope) => $theme2($scope, $theme($scope)), "user", "theme", 0);
const $locale2__script = _script_patch(_filled_id("__tests__/tags/code-block.marko/effect/locale#3 locale"), ($scope) => console.log($scope.locale()));
const $locale2 = /*@__PURE__*/ _const("locale", $locale2__script);
const $setup__$global_locale = /*@__PURE__*/ _fill_global("__tests__/tags/code-block.marko/global/$global_locale#8", ($scope) => $locale2($scope, $locale($scope)), "locale");
function $setup$1($scope) {
	$setup__$global_user($scope);
	$setup__$global_locale($scope);
}
const $input_text = /*@__PURE__*/ _const("input_text", $input_text__OR__highlight);
const $input = ($scope, input) => {
	$input_match($scope, input.match);
	$input_text($scope, input.text);
};
const $highlight = _bind_global(/*@__PURE__*/ _global_path(_filled_id("__tests__/tags/code-block.marko/fn/$highlight#0 input_match")), ($scope) => function(text) {
	return text.replace($scope.input_match, (m) => `<b class=${_debug_global_read($scope.$global, "user").theme}>${m}</b>`);
}, "user", "theme", 0);
const $theme = _bind_global(/*@__PURE__*/ _global_path("__tests__/tags/code-block.marko/fn/$theme#1"), ($scope) => function() {
	return $scope.$global.user.theme;
}, "user", "theme", 0);
const $locale = _bind_global("__tests__/tags/code-block.marko/fn/$locale#2", ($scope) => function() {
	return $scope.$global.locale;
}, "locale");
var code_block_default = /*@__PURE__*/ _template("__tests__/tags/code-block.marko", $template$1, "D l", $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>edit</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l");
const $text = /*@__PURE__*/ _fill("__tests__/template.marko/fill/text#1", /*@__PURE__*/ _fill_let("text/2", ($scope) => $input_text($scope["#childScope/1"], $scope.text)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$text($scope, "xa");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$input_match($scope["#childScope/1"], /x/g);
	$text($scope, "axbx");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
