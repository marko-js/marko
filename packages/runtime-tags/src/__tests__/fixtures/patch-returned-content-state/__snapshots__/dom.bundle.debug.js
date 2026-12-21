// tags/one.marko
const $template$3 = "";
const $walks$3 = "";
const $setup$3 = ($_) => {};
const $input_content$2 = /*@__PURE__*/ _const("input_content", ($scope) => _return($scope, $scope.input_content));
const $input$3 = ($scope, input) => $input_content$2($scope, input.content);
var one_default = /*@__PURE__*/ _template("__tests__/tags/one.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$3));

// tags/two.marko
const $template$2 = "<i></i>";
const $walks$2 = "b";
const $setup$2 = ($_) => {};
const $input_content$1 = /*@__PURE__*/ _const("input_content", ($scope) => _return($scope, $scope.input_content));
const $input$2 = ($scope, input) => $input_content$1($scope, input.content);
var two_default = /*@__PURE__*/ _template("__tests__/tags/two.marko", $template$2, "b", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/wrap.marko
const $template$1 = "<!><!><div></div>";
const $walks$1 = "b1b b";
const $setup$1 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $item);
const $item = _var_resume("__tests__/tags/wrap.marko/var/item#0", /*@__PURE__*/ _fill("__tests__/tags/wrap.marko/var/item#0", ($scope, item) => _attr_content($scope, "#div/2", item)));
const $input_first__OR__input_content = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_first+input_content#1", 7, ($scope) => $dynamicTag($scope, $scope.input_first ? one_default : two_default, ($_) => ({ content: $scope.input_content })));
const $input_first = /*@__PURE__*/ _const("input_first", $input_first__OR__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_first__OR__input_content);
const $input$1 = ($scope, input) => {
	$input_first($scope, input.first);
	$input_content($scope, input.content);
};
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content__Item = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_content($scope["#childScope/0"], $scope._.Item));
const $if_content__setup = ($scope) => {
	$if_content__Item._($scope);
	$input_first($scope["#childScope/0"]);
};
const $Item_content__count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/2", ($scope) => _text($scope["#text/1"], $scope.count)));
const $Item_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$Item_content__count($scope, +$scope.count + 1);
}));
const $Item_content__setup = ($scope) => {
	$Item_content__count($scope, 1);
	$Item_content__setup__script($scope);
};
const $Item_content = _content_resume("__tests__/template.marko/content#0", "<button> </button>", " D ", $Item_content__setup);
const $Item = /*@__PURE__*/ _const("Item");
function $setup($scope) {
	$Item($scope, { content: $Item_content($scope) });
}
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
