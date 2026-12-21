// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__input_first._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__input_first = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_first#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_first$1($scope["#childScope/0"], $scope._.input_first)));
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
	$input_first($scope, input.first);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
const $input_first = /*@__PURE__*/ _const("input_first", $if_content__input_first);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/a.marko
const $template$3 = "";
const $walks$3 = "";
function $setup$3($scope) {
	_return($scope, true);
}
var a_default = /*@__PURE__*/ _template("__tests__/tags/a.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$3));

// tags/b.marko
const $template$2 = "<i></i>";
const $walks$2 = "b";
const $setup$2 = ($_) => {};
const $input_content$1 = /*@__PURE__*/ _const("input_content", ($scope) => _return($scope, $scope.input_content));
const $input$2 = ($scope, input) => $input_content$1($scope, input.content);
var b_default = /*@__PURE__*/ _template("__tests__/tags/b.marko", $template$2, "b", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/wrap.marko
const $template$1 = "<!><!><!><!>";
const $walks$1 = "b1b%c";
const $setup$1 = ($_) => {};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__item = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.item));
const $if_content__setup = $if_content__item;
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $item);
const $if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $input_visible__OR__item = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_visible+item#2", 10, ($scope) => $if($scope, $scope.item !== true && $scope.input_visible ? 0 : 1), 1, "#scopeOffset/1");
const $item = _var_resume("__tests__/tags/wrap.marko/var/item#0", /*@__PURE__*/ _fill("__tests__/tags/wrap.marko/var/item#0", /*@__PURE__*/ _const("item", ($scope) => {
	$input_visible__OR__item($scope);
	$if_content__item($scope);
})));
const $input_first__OR__input_content = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_first+input_content#1", 7, ($scope) => $dynamicTag($scope, $scope.input_first ? a_default : b_default, ($_) => ({ content: $scope.input_content })));
const $input_first$1 = /*@__PURE__*/ _const("input_first", $input_first__OR__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_first__OR__input_content);
const $input_visible = /*@__PURE__*/ _const("input_visible", $input_visible__OR__item);
const $input$1 = ($scope, input) => {
	$input_first$1($scope, input.first);
	$input_content($scope, input.content);
	$input_visible($scope, input.visible);
};
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, $walks$1, 0, $input$1);

// tags/host.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
const $Item_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/host.marko/subscribe/input_label#1", "input_label/6", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/tags/host.marko/subscribers/input_label#2", 0);
const $Item_content__setup = $Item_content__input_label;
const $Item_content = /*@__PURE__*/ _content("__tests__/tags/host.marko/content#0", "<button> </button>", "D ", $Item_content__setup);
_content_closures_resume($Item_content);
const $Item = ($scope, Item) => $input_content($scope["#childScope/0"], Item);
function $setup($scope) {
	$input_visible($scope["#childScope/0"], true);
	$Item($scope, { content: $Item_content($scope) });
}
const $input_first = ($scope, input_first) => $input_first$1($scope["#childScope/0"], input_first);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_first($scope, input.first);
};
const $input_label__closure = /*@__PURE__*/ _closure($Item_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var host_default = /*@__PURE__*/ _template("__tests__/tags/host.marko", $template, $walks, $setup, $input);
