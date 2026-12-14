// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_tag__OR__Inner = /*@__PURE__*/ _or(1, ($scope) => $if_content__dynamicTag($scope, $scope._.input_tag, ($_) => ({ content: $scope._.Inner })), "__tests__/template.marko_2_input_tag#0:6_Inner#0:8/setup");
const $if_content__input_tag = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_tag__OR__Inner, "__tests__/template.marko_2_input_tag#0:6/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_tag._($scope);
	$if_content__Inner._($scope);
};
const $if_content__Inner = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_tag__OR__Inner);
const $Inner_content__input_label = /*@__PURE__*/ _closure_get("input_label/10", ($scope) => _text($scope["#text/0"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:4/subscribe", 0, "__tests__/template.marko_0_input_label#4/subscribers", 0);
const $Inner_content__setup = $Inner_content__input_label;
const $Inner_content = /*@__PURE__*/ _content("__tests__/template.marko_1*content", "<b> </b>", "D ", $Inner_content__setup);
_content_closures_resume($Inner_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_named__OR__Inner = /*@__PURE__*/ _or(9, ($scope) => $dynamicTag($scope, $scope.input_named && $scope.Inner, ($_) => ({ x: 1 })), "__tests__/template.marko_0_input_named#7_Inner#8/setup");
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
