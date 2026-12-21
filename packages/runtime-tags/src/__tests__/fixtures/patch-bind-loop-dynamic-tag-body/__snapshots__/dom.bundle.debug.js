// tags/reveal.marko
const $template$2 = "<button>show</button><!><!>";
const $walks$2 = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/reveal.marko/setup/input_content#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content)));
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $show = /*@__PURE__*/ _fill("__tests__/tags/reveal.marko/fill/show#1", /*@__PURE__*/ _fill_let("show/5", ($scope) => $if($scope, $scope.show ? 0 : 1)));
const $setup__script = _script("__tests__/tags/reveal.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup$2($scope) {
	$show($scope, false);
	$setup__script($scope);
}
const $input$2 = ($scope, input) => $input_content$1($scope, input.content);
const $input_content$1 = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var reveal_default = /*@__PURE__*/ _template("__tests__/tags/reveal.marko", $template$2, $walks$2, $setup$2, $input$2);

// tags/card.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<section>${_w0}</section>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($walks$2);
function $setup$1($scope) {
	$setup$2($scope["#childScope/0"]);
}
const $input_content = ($scope, input_content) => $input_content$1($scope["#childScope/0"], input_content);
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $inputwrapCarddiv_content__row_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/row_label#1", "row_label/6", ($scope) => _text($scope["#text/0"], $scope._.row_label), 0, "__tests__/template.marko/subscribers/row_label#4", 0);
const $inputwrapCarddiv_content__setup = $inputwrapCarddiv_content__row_label;
const $inputwrapCarddiv_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<b> </b>", "D ", $inputwrapCarddiv_content__setup);
_content_closures_resume($inputwrapCarddiv_content);
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputwrapCarddiv_content);
const $for_content__input_wrap = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_wrap#3", /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__dynamicTag($scope, $scope._.input_wrap ? card_default : "div"), 5));
const $for_content__setup = $for_content__input_wrap;
const $for_content__$params = ($scope, row) => $for_content__row_label($scope, row?.label);
const $for_content__row_label__closure = /*@__PURE__*/ _closure($inputwrapCarddiv_content__row_label);
const $for_content__row_label = /*@__PURE__*/ _const("row_label", $for_content__row_label__closure);
const $for = /*@__PURE__*/ _for_of("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows, "id"]);
const $input = ($scope, input) => {
	$input_rows($scope, input.rows);
	$input_wrap($scope, input.wrap);
};
const $input_wrap = /*@__PURE__*/ _const("input_wrap", $for_content__input_wrap);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
