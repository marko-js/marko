// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content__data_label = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_label($scope["#childScope/0"], $scope._.data_label));
const $if_content__setup = ($scope) => {
	$if_content__data_label._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $data = ($scope, data) => {
	$if($scope, data?.on ? 0 : 1);
	$data_label($scope, data?.label);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1), $if_content__setup);
const $data_label = /*@__PURE__*/ _const("data_label", $if_content__data_label);
const $setup__$global_data = /*@__PURE__*/ _fill_global("__tests__/template.marko_0_$global_data#6", ($scope) => $data($scope, $scope.$global.data), "data");
const $setup = $setup__$global_data;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);

// tags/wrap.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_as__OR__input_content = /*@__PURE__*/ _or(5, ($scope) => $dynamicTag($scope, $scope.input_as || "div", ($_) => ({ content: $scope.input_content })), "__tests__/tags/wrap.marko_0_input_as#3_input_content#4/setup");
const $input_as = /*@__PURE__*/ _const("input_as", $input_as__OR__input_content);
const $input_content$1 = /*@__PURE__*/ _const("input_content", $input_as__OR__input_content);
const $input$2 = ($scope, input) => {
	$input_as($scope, input.as);
	$input_content$1($scope, input.content);
};
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$2, "b%c", 0, $input$2);

// tags/outer.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $input_content = ($scope, input_content) => $input_content$1($scope["#childScope/0"], input_content);
function $setup$1($scope) {
	$input_as($scope["#childScope/0"]);
}
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var outer_default = /*@__PURE__*/ _template("__tests__/tags/outer.marko", $template$1, $walks$1, $setup$1, $input$1);

// tags/host.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
const $Item_content__input_label = /*@__PURE__*/ _closure_get("input_label/5", ($scope) => _text($scope["#text/1"], $scope._.input_label), "__tests__/tags/host.marko_1_input_label#0:3/subscribe");
const $Item_content__setup__script = _script("__tests__/tags/host.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	console.log($scope._.input_label);
}));
const $Item_content__setup = ($scope) => {
	$Item_content__input_label($scope);
	$Item_content__setup__script($scope);
};
const $Item_content = /*@__PURE__*/ _content("__tests__/tags/host.marko_1*content", "<button> </button>", " D ", $Item_content__setup);
const $Item = ($scope, Item) => $input_content($scope["#childScope/0"], Item);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$Item($scope, { content: $Item_content($scope) });
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($Item_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var host_default = /*@__PURE__*/ _template("__tests__/tags/host.marko", $template, $walks, $setup, $input);
