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
const $if_content__fmt = /*@__PURE__*/ _register("__tests__/template.marko/setup/fmt#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _text($scope["#text/0"], $scope._.fmt("x"))));
const $if_content__setup = $if_content__fmt;
const $wrap_content__if = /*@__PURE__*/ _if("#text/1", "<p> </p>", "D ", $if_content__setup);
const $wrap_content__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/5", ($scope) => $wrap_content__if($scope, $scope.open ? 0 : 1)));
const $wrap_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$wrap_content__open($scope, !$scope.open);
}));
const $wrap_content__setup = ($scope) => {
	$wrap_content__open($scope, false);
	$wrap_content__setup__script($scope);
};
const $wrap_content__$params = ($scope, $params2) => $wrap_content__fmt($scope, $params2[0].fmt);
const $wrap_content__fmt = /*@__PURE__*/ _const("fmt", $if_content__fmt);
const $wrap_content = _content_resume("__tests__/template.marko/content#0", "<button class=call>toggle</button><!><!>", " b%", $wrap_content__setup, $wrap_content__$params);
function $setup($scope) {
	$input_content($scope["#childScope/0"], $wrap_content($scope));
}
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
