// tags/wrap.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$2 = ($scope, input) => $input_content($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$2, "b%c", 0, $input$2);

// tags/tree.marko
const $Tree_content__walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&%c`)("b%c");
const $Tree_content__template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><!>`)($template$2);
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template$1);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks$1);
const $catch_content$1 = _content_resume("__tests__/tags/tree.marko/content#4", ".");
const $wrap_content__item_label$1 = /*@__PURE__*/ _closure_get_setup("__tests__/tags/tree.marko/subscribe/item_label#3", "item_label/7", ($scope) => _text($scope["#text/0"], $scope._.item_label));
const $wrap_content__setup$1 = $wrap_content__item_label$1;
const $wrap_content$1 = /*@__PURE__*/ _content("__tests__/tags/tree.marko/content#2", "<b> </b>", "D ", $wrap_content__setup$1);
const $await_content__setup$1 = ($scope) => $Tree_content__setup$1($scope["#childScope/0"]);
const $await_content__$params$1 = ($scope, next) => $Tree_content__tag_input_item$1($scope["#childScope/0"], next);
const $await_content$1 = /*@__PURE__*/ _await_content("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks$1), $await_content__setup$1);
const $try_content__await_promise$1 = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params$1);
const $try_content__item_next$1 = /*@__PURE__*/ _closure_get_setup("__tests__/tags/tree.marko/subscribe/item_next#1", "item_next/8", ($scope) => $try_content__await_promise$1($scope, $scope._.item_next));
const $try_content__setup$1 = ($scope) => {
	$try_content__item_next$1($scope);
	$await_content$1($scope);
};
const $Tree_content__try$1 = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup$1, 0, $catch_content$1);
const $Tree_content__setup$1 = ($scope) => {
	$input_content_direct($scope["#childScope/0"], $wrap_content$1($scope));
	$Tree_content__try$1($scope);
};
const $Tree_content__tag_input_item$1 = ($scope, item) => {
	$Tree_content__item_label$1($scope, item?.label);
	$Tree_content__item_next$1($scope, item?.next);
};
const $Tree_content__$params$1 = ($scope, $params2) => $Tree_content__$temp$1($scope, $params2[0]);
const $Tree_content__$temp$1 = ($scope, $temp) => $Tree_content__tag_input_item$1($scope, $temp.item);
const $Tree_content__item_label__closure$1 = /*@__PURE__*/ _closure($wrap_content__item_label$1);
const $Tree_content__item_label$1 = /*@__PURE__*/ _const("item_label", $Tree_content__item_label__closure$1);
const $Tree_content__item_next__closure$1 = /*@__PURE__*/ _closure($try_content__item_next$1);
const $Tree_content__item_next$1 = /*@__PURE__*/ _const("item_next", $Tree_content__item_next__closure$1);
function $setup$1($scope) {
	$Tree_content__setup$1($scope["#childScope/0"]);
}
const $input_item$1 = ($scope, input_item) => $Tree_content__tag_input_item$1($scope["#childScope/0"], input_item);
const $input$1 = ($scope, input) => $input_item$1($scope, input.item);
var tree_default = /*@__PURE__*/ _template("__tests__/tags/tree.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $Tree_content__walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&%c`)("b%c");
const $Tree_content__template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><!>`)($template$2);
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $catch_content = _content_resume("__tests__/template.marko/content#4", ".");
const $wrap_content__item_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/item_label#3", "item_label/7", ($scope) => _text($scope["#text/0"], $scope._.item_label));
const $wrap_content__setup = $wrap_content__item_label;
const $wrap_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<em> </em>", "D ", $wrap_content__setup);
const $await_content__setup = ($scope) => $Tree_content__setup($scope["#childScope/0"]);
const $await_content__$params = ($scope, next) => $Tree_content__tag_input_item($scope["#childScope/0"], next);
const $await_content = /*@__PURE__*/ _await_content("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks), $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__item_next = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/item_next#1", "item_next/8", ($scope) => $try_content__await_promise($scope, $scope._.item_next));
const $try_content__setup = ($scope) => {
	$try_content__item_next($scope);
	$await_content($scope);
};
const $Tree_content__try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $Tree_content__setup = ($scope) => {
	$input_content_direct($scope["#childScope/0"], $wrap_content($scope));
	$Tree_content__try($scope);
};
const $Tree_content__tag_input_item = ($scope, item) => {
	$Tree_content__item_label($scope, item?.label);
	$Tree_content__item_next($scope, item?.next);
};
const $Tree_content__$params = ($scope, $params2) => $Tree_content__$temp($scope, $params2[0]);
const $Tree_content__$temp = ($scope, $temp) => $Tree_content__tag_input_item($scope, $temp.item);
const $Tree_content__item_label__closure = /*@__PURE__*/ _closure($wrap_content__item_label);
const $Tree_content__item_label = /*@__PURE__*/ _const("item_label", $Tree_content__item_label__closure);
const $Tree_content__item_next__closure = /*@__PURE__*/ _closure($try_content__item_next);
const $Tree_content__item_next = /*@__PURE__*/ _const("item_next", $Tree_content__item_next__closure);
const $if_content__input_item = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_item#6", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	$Tree_content__tag_input_item($scope["#childScope/0"], $scope._.input_item);
	$input_item$1($scope["#childScope/1"], $scope._.input_item);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_item._($scope);
	$Tree_content__setup($scope["#childScope/0"]);
	$setup$1($scope["#childScope/1"]);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<!>`)($Tree_content__template, $template$1), /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}&b`)($Tree_content__walks, $walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_item($scope, input.item);
};
const $input_item = /*@__PURE__*/ _const("input_item", $if_content__input_item);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
