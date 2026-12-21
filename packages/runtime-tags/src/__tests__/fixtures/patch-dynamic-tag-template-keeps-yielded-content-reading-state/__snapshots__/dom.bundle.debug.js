// tags/keep.marko
const $template$3 = "<button>toggle</button><!><!>";
const $walks$3 = " b%c";
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content__$params = ($scope, body) => $for_content__dynamicTag($scope, body);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", 0, $for_content__$params);
const $if_content__input_items = /*@__PURE__*/ _register("__tests__/tags/keep.marko/setup/input_items#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__for($scope, [$scope._.input_items])));
const $if_content__setup = $if_content__input_items;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/keep.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script$1 = _script("__tests__/tags/keep.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$3($scope) {
	$open($scope, false);
	$setup__script$1($scope);
}
const $input$2 = ($scope, input) => $input_items($scope, input.items);
const $input_items = /*@__PURE__*/ _const("input_items", $if_content__input_items);
var keep_default = /*@__PURE__*/ _template("__tests__/tags/keep.marko", $template$3, $walks$3, $setup$3, $input$2);

// tags/plain.marko
const $template$2 = "<p>plain</p>";
const $walks$2 = "b";
const $setup$2 = ($_) => {};
var plain_default = /*@__PURE__*/ _template("__tests__/tags/plain.marko", $template$2, "b");

// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function* yields(content) {
	yield content;
}
const $Body_content__input_count = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_count#1", "input_count/7", ($scope) => _text($scope["#text/0"], $scope._.input_count), 0, "__tests__/tags/panel.marko/subscribers/input_count#3", 0);
const $Body_content__setup = $Body_content__input_count;
const $Body_content = /*@__PURE__*/ _content("__tests__/tags/panel.marko/content#0", "<b> </b>", "D ", $Body_content__setup);
_content_closures_resume($Body_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_keep__OR__Body = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/input_keep+Body#2", 6, ($scope) => $dynamicTag($scope, $scope.input_keep ? keep_default : plain_default, ($_) => ({ items: yields($scope.Body) })));
const $Body = /*@__PURE__*/ _const("Body", $input_keep__OR__Body);
function $setup$1($scope) {
	$Body($scope, { content: $Body_content($scope) });
}
const $input_keep$1 = /*@__PURE__*/ _const("input_keep", $input_keep__OR__Body);
const $input$1 = ($scope, input) => {
	$input_count($scope, input.count);
	$input_keep$1($scope, input.keep);
};
const $input_count__closure = /*@__PURE__*/ _closure($Body_content__input_count);
const $input_count = /*@__PURE__*/ _const("input_count", $input_count__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>more</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/5", ($scope) => $input_count($scope["#childScope/1"], $scope.count)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$count($scope, 1);
	$setup__script($scope);
}
const $input_keep = ($scope, input_keep) => $input_keep$1($scope["#childScope/1"], input_keep);
const $input = ($scope, input) => $input_keep($scope, input.keep);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
