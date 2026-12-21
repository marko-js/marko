// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/a.marko
const $template$3 = "";
const $walks$3 = "";
const $setup$3 = ($_) => {};
const $input_content$2 = /*@__PURE__*/ _const("input_content", ($scope) => _return($scope, $scope.input_content));
const $input$3 = ($scope, input) => $input_content$2($scope, input.content);
var a_default = /*@__PURE__*/ _template("__tests__/tags/a.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$3));

// tags/b.marko
const $template$2 = "<i></i>";
const $walks$2 = "b";
const $setup$2 = ($_) => {};
const $input_content$1 = /*@__PURE__*/ _const("input_content", ($scope) => _return($scope, $scope.input_content));
const $input$2 = ($scope, input) => $input_content$1($scope, input.content);
var b_default = /*@__PURE__*/ _template("__tests__/tags/b.marko", $template$2, "b", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/wrap.marko
const $template$1 = "<!><!><!><!><!>";
const $walks$1 = "b1b%b%c";
const $setup$1 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $item);
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/2");
const $dynamicTag3 = /*@__PURE__*/ _dynamic_tag("#text/3");
const $input_tag__OR__item = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_tag+item#2", 11, ($scope) => $dynamicTag3($scope, $scope.input_tag || "p", ($_) => ({ content: $scope.item })), 1, "#scopeOffset/1");
const $item = _var_resume("__tests__/tags/wrap.marko/var/item#0", /*@__PURE__*/ _fill("__tests__/tags/wrap.marko/var/item#0", /*@__PURE__*/ _const("item", ($scope) => {
	$dynamicTag2($scope, $scope.item);
	$input_tag__OR__item($scope);
})));
const $input_first__OR__input_content = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_first+input_content#1", 8, ($scope) => $dynamicTag($scope, $scope.input_first ? a_default : b_default, ($_) => ({ content: $scope.input_content })));
const $input_first = /*@__PURE__*/ _const("input_first", $input_first__OR__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_first__OR__input_content);
const $input_tag = /*@__PURE__*/ _const("input_tag", $input_tag__OR__item);
const $input$1 = ($scope, input) => {
	$input_first($scope, input.first);
	$input_content($scope, input.content);
	$input_tag($scope, input.tag);
};
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, $walks$1, 0, $input$1);

// tags/host.marko
const $template = /*@__PURE__*/ ((_w0) => `<button id=toggle>toggle</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)($walks$1);
const $Item_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/host.marko/subscribe/input_label#3", "input_label/7", ($scope) => _text($scope["#text/1"], $scope._.input_label), 0, "__tests__/tags/host.marko/subscribers/input_label#5", 0);
const $Item_content__setup__script = _script("__tests__/tags/host.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	console.log($scope._.input_label);
}));
const $Item_content__setup = ($scope) => {
	$Item_content__input_label($scope);
	$Item_content__setup__script($scope);
};
const $Item_content = _content_resume("__tests__/tags/host.marko/content#1", "<button> </button>", " D ", $Item_content__setup);
const $Item = ($scope, Item) => $input_content($scope["#childScope/1"], Item);
const $first = /*@__PURE__*/ _fill("__tests__/tags/host.marko/fill/first#4", /*@__PURE__*/ _fill_let("first/6", ($scope) => $input_first($scope["#childScope/1"], $scope.first)));
const $setup__script = _script("__tests__/tags/host.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$first($scope, !$scope.first);
}));
function $setup($scope) {
	$input_tag($scope["#childScope/1"]);
	$Item($scope, { content: $Item_content($scope) });
	$first($scope, false);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($Item_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var host_default = /*@__PURE__*/ _template("__tests__/tags/host.marko", $template, $walks, $setup, $input);
