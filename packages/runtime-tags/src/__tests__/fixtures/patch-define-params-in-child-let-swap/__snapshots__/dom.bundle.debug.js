// tags/card.marko
const $template$1 = "<section><button>swap</button><!></section>";
const $walks$1 = "D b%l";
const $Other_content__$params = ($scope, $params2) => _text($scope["#text/0"], $params2[0].n);
const $Other_content = _content_resume("__tests__/tags/card.marko/content#1", "<b>other <!></b>", "Db%", 0, $Other_content__$params);
const $Other = /*@__PURE__*/ _const("Other");
const $setup__script = _script("__tests__/tags/card.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$c($scope, $scope.Other);
}));
function $setup$1($scope) {
	$Other($scope, { content: $Other_content($scope) });
	$setup__script($scope);
}
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $c = /*@__PURE__*/ _fill("__tests__/tags/card.marko/fill/c#2", /*@__PURE__*/ _fill_let("c/6", ($scope) => $dynamicTag($scope, $scope.c, ($_) => ({ n: 2 }))));
const $input_content = $c;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $Row_content__walks = "D%c%l";
const $Row_content__template = "<em><!> <!></em>";
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($Row_content__template, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)($Row_content__walks, $walks$1);
const $Row_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/6", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#2", 0);
const $Row_content__setup = $Row_content__input_label;
const $Row_content__n = ($scope, n) => _text($scope["#text/1"], n);
const $Row_content__$params = ($scope, $params2) => $Row_content__$temp($scope, $params2[0]);
const $Row_content__$temp = ($scope, $temp) => $Row_content__n($scope, $temp.n);
const $Row_content = _content_resume("__tests__/template.marko/content#0", $Row_content__template, $Row_content__walks, $Row_content__setup, $Row_content__$params);
const $Row = ($scope, Row) => $input_content($scope["#childScope/1"], Row);
function $setup($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Row_content__setup($scope["#childScope/0"]);
	$Row_content__n($scope["#childScope/0"], 1);
	$setup$1($scope["#childScope/1"]);
	$Row($scope, { content: $Row_content($scope) });
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($Row_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
