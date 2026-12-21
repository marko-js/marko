// tags/getter.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = ($_) => {};
const $input_label$1 = /*@__PURE__*/ _const("input_label", ($scope) => _return($scope, $_return($scope)));
const $input$2 = ($scope, input) => $input_label$1($scope, input.label);
const $_return = ($scope) => () => console.log("get", $scope.input_label);
_resumed[_filled_id("__tests__/tags/getter.marko/fn/$_return#0 input_label")] = $_return;
var getter_default = /*@__PURE__*/ _template("__tests__/tags/getter.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$2));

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
const $inputtag_content = _content_resume("__tests__/template.marko/content#4", "x");
const $card_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#2", "input_label/6", ($scope) => $input_label$1($scope["#childScope/0"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_label#6", 0);
const $card_content__setup = ($scope) => {
	$card_content__input_label($scope);
	$card_content__input_tag($scope);
	_var($scope, "#childScope/0", $card_content__get);
};
const $card_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/2", $inputtag_content);
const $card_content__input_tag__OR__get = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_tag+get#8", 4, ($scope) => $card_content__dynamicTag($scope, $scope._._.input_tag, ($_) => ({ onClick: $scope.get })), 1, "#scopeOffset/1");
const $card_content__input_tag = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_tag#3", "input_tag/7", $card_content__input_tag__OR__get, ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_tag#7", 0);
const $card_content__get = _var_resume("__tests__/template.marko/var/get#0", /*@__PURE__*/ _const("get", $card_content__input_tag__OR__get));
const $card_content = _content_resume("__tests__/template.marko/content#1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><!>`)(""), /*@__PURE__*/ ((_w0) => `0${_w0}&b%c`)(""), $card_content__setup);
const $if_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$input_content($scope["#childScope/0"], $card_content($scope));
};
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
	$input_tag($scope, input.tag);
};
const $input_label__closure = /*@__PURE__*/ _closure($card_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_tag__closure = /*@__PURE__*/ _closure($card_content__input_tag);
const $input_tag = /*@__PURE__*/ _const("input_tag", $input_tag__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
