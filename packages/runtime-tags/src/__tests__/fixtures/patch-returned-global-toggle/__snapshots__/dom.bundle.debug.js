// tags/one.marko
const $template$3 = "";
const $walks$3 = "";
const $setup$3 = ($_) => {};
const $input_content$2 = /*@__PURE__*/ _const("input_content", ($scope) => _return($scope, $scope.input_content));
const $input$2 = ($scope, input) => $input_content$2($scope, input.content);
var one_default = /*@__PURE__*/ _template("__tests__/tags/one.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/two.marko
const $template$2 = "<i></i>";
const $walks$2 = "b";
const $setup$2 = ($_) => {};
const $input_content$1 = /*@__PURE__*/ _const("input_content", ($scope) => _return($scope, $scope.input_content));
const $input$1 = ($scope, input) => $input_content$1($scope, input.content);
var two_default = /*@__PURE__*/ _template("__tests__/tags/two.marko", $template$2, "b", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// tags/wrap.marko
const $template$1 = "<!><!><button>toggle</button><!><!>";
const $walks$1 = "b1b b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__item = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.item));
const $if_content__setup = $if_content__item;
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $item);
const $item = _fill_var_resume("__tests__/tags/wrap.marko_0_item#9/var", /*@__PURE__*/ _const("item", $if_content__item));
const $input_first__OR__input_content = /*@__PURE__*/ _or(8, ($scope) => $dynamicTag($scope, $scope.input_first ? one_default : two_default, ($_) => ({ content: $scope.input_content })), "__tests__/tags/wrap.marko_0_input_first#6_input_content#7/setup");
const $input_first = /*@__PURE__*/ _const("input_first", $input_first__OR__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_first__OR__input_content);
const $if = /*@__PURE__*/ _if("#text/3", "<!><!><!>", "b%", $if_content__setup);
const $on = /*@__PURE__*/ _fill_let("__tests__/tags/wrap.marko_0_on#10/fill", "on/10", ($scope) => $if($scope, $scope.on ? 0 : 1));
const $setup__script = _script("__tests__/tags/wrap.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$on($scope, !$scope.on);
}));
function $setup$1($scope) {
	$on($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_first($scope, input.first);
	$input_content($scope, input.content);
};
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
const $Item_content__setup__$global_x = /*@__PURE__*/ _fill_global("__tests__/template.marko_1_$global_x#0:5", ($scope) => _text($scope["#text/0"], $scope.$global.x), "x");
const $Item_content__setup = $Item_content__setup__$global_x;
const $Item_content = _content_resume("__tests__/template.marko_1*content", "<em> </em>", "D ", $Item_content__setup);
const $Item = ($scope, Item) => $input_content($scope["#childScope/0"], Item);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_first($scope["#childScope/0"]);
	$Item($scope, { content: $Item_content($scope) });
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
