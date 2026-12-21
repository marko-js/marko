// tags/inner.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content$1 = $dynamicTag;
const $input$1 = ($scope, input) => $input_content$1($scope, input.content);
var inner_default = /*@__PURE__*/ _template("__tests__/tags/inner.marko", $template$2, "b%c", 0, $input$1);

// tags/outer.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $inner_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $inner_content__input_content = /*@__PURE__*/ _closure_get("input_content/4", ($scope) => $inner_content__dynamicTag($scope, $scope._.input_content), 0, "__tests__/tags/outer.marko/subscribe/input_content#2");
const $inner_content__setup__script = _script("__tests__/tags/outer.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	this.doThing();
}));
const $inner_content__setup = ($scope) => {
	$inner_content__input_content($scope);
	$inner_content__setup__script($scope);
};
const $inner_content = /*@__PURE__*/ _content("__tests__/tags/outer.marko/content#0", "<button>click</button><!><!>", " b%", $inner_content__setup);
function $setup$1($scope) {
	$input_content_direct($scope["#childScope/0"], $inner_content($scope));
}
const $input = ($scope, input) => $input_content($scope, input.content);
const $input_content__closure = /*@__PURE__*/ _closure($inner_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
var outer_default = /*@__PURE__*/ _template("__tests__/tags/outer.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button id=increment>click</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)($walks$1);
const $outer_content__count = /*@__PURE__*/ _closure_get("count/3", ($scope) => _text($scope["#text/0"], $scope._.count), 0, "__tests__/template.marko/subscribe/count#2");
const $outer_content__setup = $outer_content__count;
const $outer_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<span> </span>", "D ", $outer_content__setup);
const $count__closure = /*@__PURE__*/ _closure($outer_content__count);
const $count = /*@__PURE__*/ _let("count/2", $count__closure);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_content($scope["#childScope/0"], $outer_content($scope));
	$count($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
