// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content__OR__input_title = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_content+input_title#1", 5, ($scope) => $dynamicTag($scope, $scope.input_content, ($_) => ({ fmts: [$fmts($scope)] })));
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__OR__input_title);
const $input_title$1 = /*@__PURE__*/ _const("input_title", $input_content__OR__input_title);
const $input$1 = ($scope, input) => {
	$input_content($scope, input.content);
	$input_title$1($scope, input.title);
};
const $fmts = ($scope) => (value) => $scope.input_title + ":" + value;
_resumed[_filled_id("__tests__/tags/wrap.marko/fn/$fmts#0 input_title")] = $fmts;
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $for_content__fmt__OR__count = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/fmt+count#4", 5, ($scope) => _text($scope["#text/1"], $scope.fmt($scope.count)));
const $for_content__count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#3", /*@__PURE__*/ _fill_let("count/4", $for_content__fmt__OR__count));
const $for_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$for_content__count($scope, +$scope.count + 1);
}));
const $for_content__setup = ($scope) => {
	$for_content__count($scope, 0);
	$for_content__setup__script($scope);
};
const $for_content__fmt = /*@__PURE__*/ _const("fmt", $for_content__fmt__OR__count);
const $for_content__$params = $for_content__fmt;
const $wrap_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button class=call> </button>", " D ", $for_content__setup, $for_content__$params);
const $wrap_content__$params = ($scope, $params2) => $wrap_content__for($scope, [$params2[0].fmts]);
const $wrap_content = _content_resume("__tests__/template.marko/content#0", "<!><!><!>", "b%", 0, $wrap_content__$params);
function $setup($scope) {
	$input_content($scope["#childScope/0"], $wrap_content($scope));
}
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
