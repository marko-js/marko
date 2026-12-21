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
const $setup__$global_data = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_data#0", ($scope) => $data($scope, $scope.$global.data), "data");
const $setup = $setup__$global_data;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);

// tags/a.marko
const $template$3 = "<section><!></section>";
const $walks$3 = "D%l";
const $setup$3 = ($_) => {};
const $dynamicTag$2 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_tag__OR__input_content$1 = /*@__PURE__*/ _or_setup("__tests__/tags/a.marko/setup/input_tag+input_content#0", 5, ($scope) => $dynamicTag$2($scope, $scope.input_tag || "p", ($_) => ({ content: $scope.input_content })));
const $input_tag$1 = /*@__PURE__*/ _const("input_tag", $input_tag__OR__input_content$1);
const $input_content$2 = /*@__PURE__*/ _const("input_content", $input_tag__OR__input_content$1);
const $input$3 = ($scope, input) => {
	$input_tag$1($scope, input.tag);
	$input_content$2($scope, input.content);
};
var a_default = /*@__PURE__*/ _template("__tests__/tags/a.marko", $template$3, "D%l", 0, $input$3);

// tags/b.marko
const $template$2 = "<div><!></div>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_tag__OR__input_content = /*@__PURE__*/ _or_setup("__tests__/tags/b.marko/setup/input_tag+input_content#0", 5, ($scope) => $dynamicTag$1($scope, $scope.input_tag || "p", ($_) => ({ content: $scope.input_content })));
const $input_tag = /*@__PURE__*/ _const("input_tag", $input_tag__OR__input_content);
const $input_content$1 = /*@__PURE__*/ _const("input_content", $input_tag__OR__input_content);
const $input$2 = ($scope, input) => {
	$input_tag($scope, input.tag);
	$input_content$1($scope, input.content);
};
var b_default = /*@__PURE__*/ _template("__tests__/tags/b.marko", $template$2, "D%l", 0, $input$2);

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_as__OR__input_content = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_as+input_content#0", 5, ($scope) => $dynamicTag($scope, $scope.input_as ? a_default : b_default, ($_) => ({ content: $scope.input_content })));
const $input_as = /*@__PURE__*/ _const("input_as", $input_as__OR__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_as__OR__input_content);
const $input$1 = ($scope, input) => {
	$input_as($scope, input.as);
	$input_content($scope, input.content);
};
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", 0, $input$1);

// tags/host.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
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
	$input_as($scope["#childScope/0"]);
	$Item($scope, { content: $Item_content($scope) });
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($Item_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var host_default = /*@__PURE__*/ _template("__tests__/tags/host.marko", $template, $walks, $setup, $input);
