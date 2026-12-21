// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_type($scope["#childScope/0"], card_default);
	$input_depth($scope["#childScope/0"], 0);
	$input_show($scope["#childScope/0"], true);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/card.marko
const $template$1 = "<button id=toggle>toggle</button><!><!>";
const $walks$1 = " b%c";
const $if_content__dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag$1($scope, $scope._.input_content));
const $if_content__setup$1 = $if_content__input_content;
const $if$1 = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup$1);
const $open = /*@__PURE__*/ _let("open/5", ($scope) => $if$1($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/tags/card.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$1($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => $input_content($scope, input.content);
const $input_content = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, $setup$1, $input$1);

// tags/heading.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $inputtype_content__input_depth = /*@__PURE__*/ _closure_get("input_depth/8", ($scope) => _text($scope["#text/0"], $scope._._.input_depth), ($scope) => $scope._._, "__tests__/tags/heading.marko/subscribe/input_depth#2");
const $inputtype_content__setup = $inputtype_content__input_depth;
const $inputtype_content = /*@__PURE__*/ _content("__tests__/tags/heading.marko/content#1", "depth <!>", "b%", $inputtype_content__setup);
_content_closures_resume($inputtype_content);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/2", $inputtype_content);
const $if_content__input_type = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_type));
const $if_content__setup__script = _script("__tests__/tags/heading.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope._, +$scope._.count + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_type._($scope);
	$if_content__count._($scope);
	$if_content__setup__script($scope);
};
const $if_content__count = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/1"], $scope._.count));
const $count = /*@__PURE__*/ _let("count/6", $if_content__count);
function $setup($scope) {
	$count($scope, 0);
}
const $if = /*@__PURE__*/ _if("#text/0", "<button id=inc> </button><!><!>", " D l%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_type($scope, input.type);
	$input_depth($scope, input.depth);
};
const $input_type = /*@__PURE__*/ _const("input_type", $if_content__input_type);
const $input_depth__closure = /*@__PURE__*/ _closure($inputtype_content__input_depth);
const $input_depth = /*@__PURE__*/ _const("input_depth", $input_depth__closure);
var heading_default = /*@__PURE__*/ _template("__tests__/tags/heading.marko", $template, "b%c", $setup, $input);
