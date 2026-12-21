// tags/card.marko
const $template$1 = "<section><button>clear</button><!></section>";
const $walks$1 = "D b%l";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_n__OR__c = /*@__PURE__*/ _or_setup("__tests__/tags/card.marko/setup/input_n+c#2", 7, ($scope) => $dynamicTag($scope, $scope.c, ($_) => ({ n: $scope.input_n })));
const $c = /*@__PURE__*/ _fill("__tests__/tags/card.marko/fill/c#1", /*@__PURE__*/ _fill_let("c/6", $input_n__OR__c));
const $input_content = $c;
const $setup__script = _script("__tests__/tags/card.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$c($scope, undefined);
}));
const $setup$1 = $setup__script;
const $input_n = /*@__PURE__*/ _const("input_n", $input_n__OR__c);
const $input$1 = ($scope, input) => {
	$input_content($scope, input.content);
	$input_n($scope, input.n);
};
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $Row_content__walks = "D%c%l";
const $Row_content__template = "<em><!> <!></em>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!><!>`)($Row_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%c`)($Row_content__walks);
const $for_content__Row = /*@__PURE__*/ _for_closure("#text/1", ($scope) => $input_content($scope["#childScope/0"], $scope._.Row), 8);
const $for_content__setup = ($scope) => {
	$for_content__Row._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $for_content__$params = ($scope, i) => $input_n($scope["#childScope/0"], i);
const $Row_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/7", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#2", 0);
const $Row_content__setup = $Row_content__input_label;
const $Row_content__n = ($scope, n) => _text($scope["#text/1"], n);
const $Row_content__$params = ($scope, $params2) => $Row_content__$temp($scope, $params2[0]);
const $Row_content__$temp = ($scope, $temp) => $Row_content__n($scope, $temp.n);
const $Row_content = _content_resume("__tests__/template.marko/content#0", $Row_content__template, $Row_content__walks, $Row_content__setup, $Row_content__$params);
const $Row = /*@__PURE__*/ _const("Row");
function $setup($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Row_content__setup($scope["#childScope/0"]);
	$Row_content__n($scope["#childScope/0"], 0);
	$Row($scope, { content: $Row_content($scope) });
}
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_items($scope, input.items);
};
const $input_label__closure = /*@__PURE__*/ _closure($Row_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
