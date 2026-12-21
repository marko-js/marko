// card.marko
const $template$1 = "<section><em> </em><!></section>";
const $walks$1 = "E l%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/1");
const $input_meta = ($scope, input_meta) => _text($scope["#text/0"], input_meta ? input_meta.n : "-");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => {
	$input_meta($scope, input.meta);
	$input_content($scope, input.content);
};
var card_default = /*@__PURE__*/ _template("__tests__/card.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>+</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $inputonpdiv_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#5", "input_label/8", ($scope) => _text($scope["#text/0"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_label#8", 0);
const $inputonpdiv_content__setup = $inputonpdiv_content__input_label;
const $inputonpdiv_content = /*@__PURE__*/ _content("__tests__/template.marko/content#4", " ", " ", $inputonpdiv_content__setup);
const $Card_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputonpdiv_content);
const $Card_content__input_on__OR__count = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+count#7", 1, ($scope) => $Card_content__dynamicTag($scope, $scope._.input_on ? "p" : "div", ($_) => ({ "data-n": $scope._.count })));
const $Card_content__input_on = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_on#2", "input_on/7", $Card_content__input_on__OR__count);
const $Card_content__setup = ($scope) => {
	$Card_content__input_on($scope);
	$Card_content__count($scope);
};
const $Card_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/count#3", "count/9", $Card_content__input_on__OR__count);
const $Card_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<!><!><!>", "b%", $Card_content__setup);
const $count__closure = /*@__PURE__*/ _closure($Card_content__count);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#6", /*@__PURE__*/ _fill_let("count/6", ($scope) => {
	$input_meta($scope["#childScope/0"], attrTag({ n: $scope.count }));
	$count__closure($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$input_content_direct($scope["#childScope/0"], $Card_content($scope));
	$count($scope, 0);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_label($scope, input.label);
};
const $input_on__closure = /*@__PURE__*/ _closure($Card_content__input_on);
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__closure);
const $input_label__closure = /*@__PURE__*/ _closure($inputonpdiv_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
