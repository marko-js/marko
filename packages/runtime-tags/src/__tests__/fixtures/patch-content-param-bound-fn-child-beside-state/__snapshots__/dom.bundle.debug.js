// tags/counter.marko
const $template$2 = "<button class=call> </button>";
const $walks$2 = " D l";
const $input_fmt__OR__indexOf = /*@__PURE__*/ _or_setup("__tests__/tags/counter.marko/setup/fmt+indexOf#2", 6, ($scope) => _text($scope["#text/1"], $scope.fmt($scope.indexOf)));
const $indexOf = /*@__PURE__*/ _fill("__tests__/tags/counter.marko/fill/indexOf#1", /*@__PURE__*/ _fill_let("indexOf/5", $input_fmt__OR__indexOf));
const $setup__script = _script("__tests__/tags/counter.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$indexOf($scope, +$scope.indexOf + 1);
}));
function $setup$2($scope) {
	$indexOf($scope, 0);
	$setup__script($scope);
}
const $fmt$1 = /*@__PURE__*/ _const("fmt", $input_fmt__OR__indexOf);
const $input$2 = ($scope, input) => $fmt$1($scope, input.fmt);
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template$2, $walks$2, $setup$2, $input$2);

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content__OR__input_title = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_content+input_title#1", 5, ($scope) => $dynamicTag($scope, $scope.input_content, ($_) => ({ fmt: $fmt($scope) })));
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__OR__input_title);
const $input_title$1 = /*@__PURE__*/ _const("input_title", $input_content__OR__input_title);
const $input$1 = ($scope, input) => {
	$input_content($scope, input.content);
	$input_title$1($scope, input.title);
};
const $fmt = ($scope) => (value) => $scope.input_title + ":" + value;
_resumed[_filled_id("__tests__/tags/wrap.marko/fn/$fmt#0 input_title")] = $fmt;
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $wrap_content__setup = ($scope) => $setup$2($scope["#childScope/0"]);
const $wrap_content__$params = ($scope, $params2) => $fmt$1($scope["#childScope/0"], $params2[0].fmt);
const $wrap_content = _content_resume("__tests__/template.marko/content#0", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2), $wrap_content__setup, $wrap_content__$params);
function $setup($scope) {
	$input_content($scope["#childScope/0"], $wrap_content($scope));
}
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
