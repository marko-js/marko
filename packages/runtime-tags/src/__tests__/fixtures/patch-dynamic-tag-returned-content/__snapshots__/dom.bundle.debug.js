// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/a.marko
const $template$4 = "";
const $walks$4 = "";
const $setup$4 = ($_) => {};
const $input_content$2 = /*@__PURE__*/ _const("input_content", ($scope) => _return($scope, $scope.input_content));
const $input$4 = ($scope, input) => $input_content$2($scope, input.content);
var a_default = /*@__PURE__*/ _template("__tests__/tags/a.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$4));

// tags/b.marko
const $template$3 = "<i></i>";
const $walks$3 = "b";
const $setup$3 = ($_) => {};
const $input_content$1 = /*@__PURE__*/ _const("input_content", ($scope) => _return($scope, $scope.input_content));
const $input$3 = ($scope, input) => $input_content$1($scope, input.content);
var b_default = /*@__PURE__*/ _template("__tests__/tags/b.marko", $template$3, "b", 0, /*@__PURE__*/ _debug_return_setup($input$3));

// tags/sink.marko
const $template$2 = "<footer><!></footer>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $input_body_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_body = $dynamicTag$1;
const $input$2 = ($scope, input) => $input_body($scope, input.body);
var sink_default = /*@__PURE__*/ _template("__tests__/tags/sink.marko", $template$2, "D%l", 0, $input$2);

// tags/wrap.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!><!><!><!><!><!>${_w0}`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b1b%b%b%b%b/${_w0}&`)("D%l");
const $setup$1 = ($_) => {};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__item = /*@__PURE__*/ _if_closure("#text/5", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.item));
const $if_content__setup = $if_content__item;
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $item);
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/2");
const $if = /*@__PURE__*/ _if("#text/5", "<header><!></header>", "D%", $if_content__setup);
const $dynamicTag3 = /*@__PURE__*/ _dynamic_tag("#text/3");
const $dynamicTag4 = /*@__PURE__*/ _dynamic_tag("#text/4", 0, 0, 1);
const $input_tag__OR__item = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_tag+item#2", 14, ($scope) => {
	$dynamicTag3($scope, $scope.input_tag || "p", ($_) => ({ content: $scope.item }));
	$dynamicTag4($scope, $scope.input_tag || "section", ($_) => [{ content: $scope.item }]);
}, 1, "#scopeOffset/1");
const $item = _var_resume("__tests__/tags/wrap.marko/var/item#0", /*@__PURE__*/ _fill("__tests__/tags/wrap.marko/var/item#0", /*@__PURE__*/ _const("item", ($scope) => {
	$input_body($scope["#childScope/6"], $scope.item);
	$dynamicTag2($scope, $scope.item);
	$if($scope, $scope.item ? 0 : 1);
	$input_tag__OR__item($scope);
	$if_content__item($scope);
})));
const $input_first__OR__input_content = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_first+input_content#1", 11, ($scope) => $dynamicTag($scope, $scope.input_first ? a_default : b_default, ($_) => ({ content: $scope.input_content })));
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
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1);
const $Item_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/host.marko/subscribe/input_label#2", "input_label/5", ($scope) => _text($scope["#text/1"], $scope._.input_label));
const $Item_content__setup__script = _script("__tests__/tags/host.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	console.log($scope._.input_label);
}));
const $Item_content__setup = ($scope) => {
	$Item_content__input_label($scope);
	$Item_content__setup__script($scope);
};
const $Item_content = /*@__PURE__*/ _content("__tests__/tags/host.marko/content#0", "<button> </button>", " D ", $Item_content__setup);
const $Item = ($scope, Item) => $input_content($scope["#childScope/0"], Item);
function $setup($scope) {
	$input_first($scope["#childScope/0"]);
	$input_tag($scope["#childScope/0"]);
	$Item($scope, { content: $Item_content($scope) });
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($Item_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var host_default = /*@__PURE__*/ _template("__tests__/tags/host.marko", $template, $walks, $setup, $input);
