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
const $template$1 = "<!><!><button>toggle</button><!><!><!>";
const $walks$1 = "b1b b%b%c";
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content__item = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrap.marko/subscribe/item#2", "item/13", ($scope) => $for_content__dynamicTag($scope, $scope._._.item), ($scope) => $scope._._);
const $for_content__setup = $for_content__item;
const $if_content2__for = /*@__PURE__*/ _for_to_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup);
const $if_content2__setup = ($scope) => $if_content2__for($scope, [2]);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__item = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.item));
const $if_content__setup = $if_content__item;
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $item);
const $item__closure = /*@__PURE__*/ _closure($for_content__item);
const $item = _var_resume("__tests__/tags/wrap.marko/var/item#0", /*@__PURE__*/ _fill("__tests__/tags/wrap.marko/var/item#0", /*@__PURE__*/ _const("item", ($scope) => {
	$if_content__item($scope);
	$item__closure($scope);
})));
const $input_first__OR__input_content = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_first+input_content#4", 9, ($scope) => $dynamicTag($scope, $scope.input_first ? a_default : b_default, ($_) => ({ content: $scope.input_content })));
const $input_first$1 = /*@__PURE__*/ _const("input_first", $input_first__OR__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_first__OR__input_content);
const $if = /*@__PURE__*/ _if("#text/3", "<header><!></header>", "D%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/wrap.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/12", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/wrap.marko/effect#1", ($scope) => _on($scope["#button/2"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$1($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $if2 = /*@__PURE__*/ _if("#text/4", "<!><!><!>", "b%", $if_content2__setup);
const $input_rows = ($scope, input_rows) => $if2($scope, input_rows ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_first$1($scope, input.first);
	$input_content($scope, input.content);
	$input_rows($scope, input.rows);
};
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, $walks$1, $setup$1, $input$1);

// tags/host.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
const $Item_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/host.marko/subscribe/input_label#1", "input_label/6", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/tags/host.marko/subscribers/input_label#2", 0);
const $Item_content__setup = $Item_content__input_label;
const $Item_content = _content_resume("__tests__/tags/host.marko/content#0", "<strong> </strong>", "D ", $Item_content__setup);
const $Item = ($scope, Item) => $input_content($scope["#childScope/0"], Item);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_first$1($scope["#childScope/0"]);
	$Item($scope, { content: $Item_content($scope) });
}
const $input_first = ($scope, input_first) => $input_rows($scope["#childScope/0"], input_first);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_first($scope, input.first);
};
const $input_label__closure = /*@__PURE__*/ _closure($Item_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var host_default = /*@__PURE__*/ _template("__tests__/tags/host.marko", $template, $walks, $setup, $input);
