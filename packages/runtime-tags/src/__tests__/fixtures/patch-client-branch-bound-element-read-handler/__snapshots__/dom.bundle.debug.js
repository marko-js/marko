// tags/card.marko
const $template$1 = "<section><button>clear</button><!><!></section>";
const $walks$1 = "D b%b%l";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/2");
const $c = _let("c/6", ($scope) => {
	$dynamicTag($scope, $scope.c);
	$dynamicTag2($scope, $scope.c);
});
const $input_content = $c;
const $setup__script = _script("__tests__/tags/card.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$c($scope, undefined);
}));
const $setup$1 = $setup__script;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $inputtag_content = _content_resume("__tests__/template.marko/content#3", "x");
const $card_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", $inputtag_content);
const $card_content__input_tag = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_tag#2", "input_tag/5", ($scope) => $card_content__dynamicTag($scope, $scope._._.input_tag, ($_) => ({ onClick: $onClick($scope) })), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_tag#5", 0);
const $card_content__setup = $card_content__input_tag;
const $card_content = _content_resume("__tests__/template.marko/content#1", "<div></div><!><!>", " b%", $card_content__setup);
const $if_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$input_content($scope["#childScope/0"], $card_content($scope));
};
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_tag($scope, input.tag);
};
const $input_tag__closure = /*@__PURE__*/ _closure($card_content__input_tag);
const $input_tag = /*@__PURE__*/ _const("input_tag", $input_tag__closure);
const $onClick = ($scope) => function() {
	_debug_el_read($scope["#div/0"]).id = "x";
};
_resumed["__tests__/template.marko/fn/$onClick#0"] = $onClick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
