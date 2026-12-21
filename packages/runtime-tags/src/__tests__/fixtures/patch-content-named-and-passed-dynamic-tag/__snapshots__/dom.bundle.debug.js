// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_tag__OR__Inner = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_tag+Inner#6", 1, ($scope) => $if_content__dynamicTag($scope, $scope._.input_tag, ($_) => ({ content: $scope._.Inner })));
const $if_content__input_tag = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_tag#5", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_tag__OR__Inner));
const $if_content__setup = ($scope) => {
	$if_content__input_tag._($scope);
	$if_content__Inner._($scope);
};
const $if_content__Inner = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_tag__OR__Inner);
const $Inner_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/10", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#3", 0);
const $Inner_content__setup = $Inner_content__input_label;
const $Inner_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<b> </b>", "D ", $Inner_content__setup);
_content_closures_resume($Inner_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_named__OR__Inner = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_named+Inner#2", 9, ($scope) => $dynamicTag($scope, $scope.input_named && $scope.Inner, ($_) => ({ x: 1 })));
const $Inner = /*@__PURE__*/ _const("Inner", $input_named__OR__Inner);
function $setup($scope) {
	$Inner($scope, { content: $Inner_content($scope) });
}
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_wrap = ($scope, input_wrap) => $if($scope, input_wrap ? 0 : 1);
const $input_named = /*@__PURE__*/ _const("input_named", $input_named__OR__Inner);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_wrap($scope, input.wrap);
	$input_tag($scope, input.tag);
	$input_named($scope, input.named);
};
const $input_label__closure = /*@__PURE__*/ _closure($Inner_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_tag = /*@__PURE__*/ _const("input_tag", $if_content__input_tag);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
