// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $Long_content__input_text = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_text#3", "input_text/9", ($scope) => _text($scope["#text/0"], $scope._.input_text), 0, "__tests__/template.marko/subscribers/input_text#5", 1);
const $Long_content__setup = $Long_content__input_text;
const $Long_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<i> </i>", "D ", $Long_content__setup);
_content_closures_resume($Long_content);
const $Short_content__input_text = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_text#1", "input_text/9", ($scope) => _text($scope["#text/0"], $scope._.input_text), 0, "__tests__/template.marko/subscribers/input_text#5", 0);
const $Short_content__setup = $Short_content__input_text;
const $Short_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<b> </b>", "D ", $Short_content__setup);
_content_closures_resume($Short_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_text__OR__input_tag__OR__input_long__OR__Short__OR__Long = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_text+input_tag+input_long+Short+Long#4", 8, ($scope) => $dynamicTag($scope, $scope.input_tag, ($_) => ({ content: $scope.input_long ? $scope.Long : $scope.input_text && $scope.Short })), 4);
const $Short = /*@__PURE__*/ _const("Short", $input_text__OR__input_tag__OR__input_long__OR__Short__OR__Long);
const $Long = /*@__PURE__*/ _const("Long", $input_text__OR__input_tag__OR__input_long__OR__Short__OR__Long);
function $setup($scope) {
	$Short($scope, { content: $Short_content($scope) });
	$Long($scope, { content: $Long_content($scope) });
}
const $input_text__closure = /*@__PURE__*/ _closure($Short_content__input_text, $Long_content__input_text);
const $input_text = /*@__PURE__*/ _const("input_text", ($scope) => {
	$input_text__OR__input_tag__OR__input_long__OR__Short__OR__Long($scope);
	$input_text__closure($scope);
});
const $input_tag = /*@__PURE__*/ _const("input_tag", $input_text__OR__input_tag__OR__input_long__OR__Short__OR__Long);
const $input_long = /*@__PURE__*/ _const("input_long", $input_text__OR__input_tag__OR__input_long__OR__Short__OR__Long);
const $input = ($scope, input) => {
	$input_text($scope, input.text);
	$input_tag($scope, input.tag);
	$input_long($scope, input.long);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
