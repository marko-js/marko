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
const $Sink_content__walks = "b%b%b%c";
const $Sink_content__template = "<!><!><!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!><!>`)($Sink_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b1b/${_w0}&%c`)($Sink_content__walks);
const $setup$1 = ($_) => {};
const $if_content3__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content3__item = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => $if_content3__dynamicTag($scope, $scope._.item));
const $if_content3__setup = $if_content3__item;
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content__body = /*@__PURE__*/ _register("__tests__/tags/wrap.marko/setup/body#6", /*@__PURE__*/ _for_closure("#text/2", ($scope) => $for_content__dynamicTag($scope, $scope._.body), 11));
const $for_content__setup = $for_content__body;
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__body = /*@__PURE__*/ _register("__tests__/tags/wrap.marko/setup/body#4", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.body)));
const $if_content__setup = $if_content__body;
const $Sink_content__if = /*@__PURE__*/ _if("#text/0", "<hr>");
const $Sink_content__present = ($scope, present) => $Sink_content__if($scope, present ? 0 : 1);
const $Sink_content__if2 = /*@__PURE__*/ _if("#text/1", "<header><!></header>", "D%", $if_content__setup);
const $Sink_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/2", "<footer><!></footer>", "D%", $for_content__setup);
const $Sink_content__body = /*@__PURE__*/ _const("body", ($scope) => {
	$Sink_content__if2($scope, $scope.body ? 0 : 1);
	$Sink_content__for($scope, [$scope.body ? [1] : []]);
	$if_content__body($scope);
	$for_content__body($scope);
});
const $Sink_content__$params = ($scope, $params2) => $Sink_content__$temp($scope, $params2[0]);
const $Sink_content__$temp = ($scope, $temp) => {
	$Sink_content__body($scope, $temp.body);
	$Sink_content__present($scope, $temp.present);
};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $item);
const $if = /*@__PURE__*/ _if("#text/3", "<main><!></main>", "D%", $if_content3__setup);
const $item = _var_resume("__tests__/tags/wrap.marko/var/item#0", /*@__PURE__*/ _fill("__tests__/tags/wrap.marko/var/item#0", /*@__PURE__*/ _const("item", ($scope) => {
	$Sink_content__body($scope["#childScope/2"], $scope.item);
	$Sink_content__present($scope["#childScope/2"], $scope.item);
	$if($scope, $scope.item ? 0 : 1);
	$if_content3__item($scope);
})));
const $input_first__OR__input_content = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_first+input_content#2", 8, ($scope) => $dynamicTag($scope, $scope.input_first ? a_default : b_default, ($_) => ({ content: $scope.input_content })));
const $input_first = /*@__PURE__*/ _const("input_first", $input_first__OR__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_first__OR__input_content);
const $input$1 = ($scope, input) => {
	$input_first($scope, input.first);
	$input_content($scope, input.content);
};
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, $walks$1, 0, $input$1);

// tags/host.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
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
	$Item($scope, { content: $Item_content($scope) });
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($Item_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var host_default = /*@__PURE__*/ _template("__tests__/tags/host.marko", $template, $walks, $setup, $input);
