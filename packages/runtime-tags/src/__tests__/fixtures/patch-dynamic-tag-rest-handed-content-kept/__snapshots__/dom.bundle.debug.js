// tags/toggle.marko
const $template$3 = "<button>toggle</button><!><!>";
const $walks$3 = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/toggle.marko/setup/input_content#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content)));
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/toggle.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/toggle.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$3($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input$3 = ($scope, input) => $input_content$1($scope, input.content);
const $input_content$1 = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var toggle_default = /*@__PURE__*/ _template("__tests__/tags/toggle.marko", $template$3, $walks$3, $setup$3, $input$3);

// tags/box.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_as__OR__rest = /*@__PURE__*/ _or_setup("__tests__/tags/box.marko/setup/as+rest#0", 5, ($scope) => $dynamicTag($scope, $scope.as || "div", ($_) => $scope.rest));
const $as = /*@__PURE__*/ _const("as", $input_as__OR__rest);
const $rest = /*@__PURE__*/ _const("rest", $input_as__OR__rest);
const $input$2 = ($scope, input) => {
	$rest($scope, (({ as, ...rest }) => rest)(input));
	$as($scope, input.as);
};
var box_default = /*@__PURE__*/ _template("__tests__/tags/box.marko", $template$2, "b%c", 0, $input$2);

// tags/mid.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = ($_) => {};
const $input_as = ($scope, input_as) => $as($scope["#childScope/0"], input_as);
const $input_title__OR__input_content = /*@__PURE__*/ _or_setup("__tests__/tags/mid.marko/setup/input_title+input_content#0", 6, ($scope) => $rest($scope["#childScope/0"], {
	title: $scope.input_title,
	content: $scope.input_content
}));
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__OR__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_title__OR__input_content);
const $input$1 = ($scope, input) => {
	$input_as($scope, input.as);
	$input_title($scope, input.title);
	$input_content($scope, input.content);
};
var mid_default = /*@__PURE__*/ _template("__tests__/tags/mid.marko", $template$1, $walks$1, 0, $input$1);

// tags/v:toggle.marko.register-default.js
_resumed["__tests__/tags/toggle.marko"] = toggle_default;

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
const $mid_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/4", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#2", 0);
const $mid_content__setup = $mid_content__input_label;
const $mid_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<b> </b>", "D ", $mid_content__setup);
_content_closures_resume($mid_content);
function $setup($scope) {
	$input_content($scope["#childScope/0"], $mid_content($scope));
	$input_as($scope["#childScope/0"], toggle_default);
}
const $input_label__closure = /*@__PURE__*/ _closure($mid_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$input_title($scope["#childScope/0"], $scope.input_label);
	$input_label__closure($scope);
});
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
