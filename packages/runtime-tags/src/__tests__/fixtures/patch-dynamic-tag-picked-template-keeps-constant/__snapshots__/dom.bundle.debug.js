// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $input_on = ($scope, input_on) => $input_on$1($scope["#childScope/0"], input_on);
function $setup($scope) {
	$input_title($scope["#childScope/0"], "fixed");
}
const $input_note = ($scope, input_note) => $input_note$1($scope["#childScope/0"], input_note);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_note($scope, input.note);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/card.marko
const $template$1 = "<button>toggle</button><!><!>";
const $walks$1 = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/input_content#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content)));
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/card.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/card.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$1($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => $input_content($scope, input.content);
const $input_content = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, $setup$1, $input$1);

// tags/panel.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $inputonCarddiv_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_title#1", "input_title/6", ($scope) => _text($scope["#text/0"], $scope._.input_title), 0, "__tests__/tags/panel.marko/subscribers/input_title#3", 0);
const $inputonCarddiv_content__setup = ($scope) => {
	$inputonCarddiv_content__input_title($scope);
	$inputonCarddiv_content__input_note($scope);
};
const $inputonCarddiv_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_note#2", "input_note/7", ($scope) => _text($scope["#text/1"], $scope._.input_note), 0, "__tests__/tags/panel.marko/subscribers/input_note#4", 0);
const $inputonCarddiv_content = /*@__PURE__*/ _content("__tests__/tags/panel.marko/content#0", "<b><!> <!></b>", "D%c%", $inputonCarddiv_content__setup);
_content_closures_resume($inputonCarddiv_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputonCarddiv_content);
const $input_on = ($scope, input_on) => $dynamicTag($scope, input_on ? card_default : "div");
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_title($scope, input.title);
	$input_note($scope, input.note);
};
const $input_title__closure = /*@__PURE__*/ _closure($inputonCarddiv_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
const $input_note__closure = /*@__PURE__*/ _closure($inputonCarddiv_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template, "b%c", 0, $input);
