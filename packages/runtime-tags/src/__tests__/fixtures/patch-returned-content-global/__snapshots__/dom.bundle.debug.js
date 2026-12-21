// tags/host.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$2);
const $Item_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/host.marko/subscribe/input_label#1", "input_label/5", ($scope) => _return($scope, $scope._.input_label));
const $Item_content__setup__$global_x = /*@__PURE__*/ _fill_global("__tests__/tags/host.marko/global/$global_x#2", ($scope) => _text($scope["#text/0"], $scope.$global.x), "x");
const $Item_content__setup = ($scope) => {
	$Item_content__input_label($scope);
	$Item_content__setup__$global_x($scope);
};
const $Item_content = /*@__PURE__*/ _content("__tests__/tags/host.marko/content#0", "<em> </em>", "D ", /*@__PURE__*/ _debug_return_setup($Item_content__setup));
const $Item = ($scope, Item) => $input_content($scope["#childScope/0"], Item);
function $setup$1($scope) {
	$input_first($scope["#childScope/0"]);
	$Item($scope, { content: $Item_content($scope) });
}
const $input$1 = ($scope, input) => $input_label$1($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($Item_content__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
var host_default = /*@__PURE__*/ _template("__tests__/tags/host.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/one.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = ($_) => {};
const $input_content$2 = /*@__PURE__*/ _const("input_content", ($scope) => _return($scope, $scope.input_content));
const $input$2 = ($scope, input) => $input_content$2($scope, input.content);
var one_default = /*@__PURE__*/ _template("__tests__/tags/one.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/two.marko
const $template$1 = "<i></i>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
const $input_content$1 = /*@__PURE__*/ _const("input_content", ($scope) => _return($scope, $scope.input_content));
const $input$1 = ($scope, input) => $input_content$1($scope, input.content);
var two_default = /*@__PURE__*/ _template("__tests__/tags/two.marko", $template$1, "b", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// tags/wrap.marko
const $template = "<!><!><!><s> </s><div></div><!><!>";
const $walks = "b1b1bD l b%c";
const $setup = ($_) => {};
_dynamic_tag_var_resume("#text/2");
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__item = /*@__PURE__*/ _if_closure("#text/6", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.item));
const $if_content__setup = $if_content__item;
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $item);
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/2", 0, ($_) => $value);
const $if = /*@__PURE__*/ _if("#text/6", "<header><!></header>", "D%", $if_content__setup);
const $item = _var_resume("__tests__/tags/wrap.marko/var/item#0", /*@__PURE__*/ _fill("__tests__/tags/wrap.marko/var/item#0", /*@__PURE__*/ _const("item", ($scope) => {
	_attr_content($scope, "#div/5", $scope.item);
	$dynamicTag2($scope, $scope.item);
	$if($scope, $scope.item ? 0 : 1);
	$if_content__item($scope);
})));
const $input_first__OR__input_content = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_first+input_content#2", 11, ($scope) => $dynamicTag($scope, $scope.input_first ? one_default : two_default, ($_) => ({ content: $scope.input_content })));
const $input_first = /*@__PURE__*/ _const("input_first", $input_first__OR__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_first__OR__input_content);
const $value = _var_resume("__tests__/tags/wrap.marko/var/value#1", /*@__PURE__*/ _fill("__tests__/tags/wrap.marko/var/value#1", ($scope, value) => _text($scope["#text/4"], value)));
const $input = ($scope, input) => {
	$input_first($scope, input.first);
	$input_content($scope, input.content);
};
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template, $walks, 0, $input);
