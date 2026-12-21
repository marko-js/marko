// tags/card.marko
const $template$3 = "<button>toggle</button><!><!>";
const $walks$3 = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/input_content#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content)));
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/card.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/card.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$3($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input$3 = ($scope, input) => $input_content$1($scope, input.content);
const $input_content$1 = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$3, $walks$3, $setup$3, $input$3);

// tags/frame.marko
const $template$2 = "<section><!></section>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_inner__OR__input_content = /*@__PURE__*/ _or_setup("__tests__/tags/frame.marko/setup/input_inner+input_content#0", 5, ($scope) => $dynamicTag$1($scope, $scope.input_inner, ($_) => ({ content: $scope.input_content })));
const $input_inner$1 = /*@__PURE__*/ _const("input_inner", $input_inner__OR__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_inner__OR__input_content);
const $input$2 = ($scope, input) => {
	$input_inner$1($scope, input.inner);
	$input_content($scope, input.content);
};
var frame_default = /*@__PURE__*/ _template("__tests__/tags/frame.marko", $template$2, "D%l", 0, $input$2);

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $inputas_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrap.marko/subscribe/input_label#1", "input_label/8", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/tags/wrap.marko/subscribers/input_label#4", 0);
const $inputas_content__setup = ($scope) => {
	$inputas_content__input_label($scope);
	$inputas_content__input_note($scope);
};
const $inputas_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrap.marko/subscribe/input_note#2", "input_note/9", ($scope) => _text($scope["#text/1"], $scope._.input_note), 0, "__tests__/tags/wrap.marko/subscribers/input_note#5", 0);
const $inputas_content = /*@__PURE__*/ _content("__tests__/tags/wrap.marko/content#0", "<b><!>: <!></b>", "D%c%", $inputas_content__setup);
_content_closures_resume($inputas_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputas_content);
const $input_as__OR__input_inner = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_as+input_inner#3", 5, ($scope) => $dynamicTag($scope, $scope.input_as, ($_) => ({ inner: $scope.input_inner })));
const $input_as = /*@__PURE__*/ _const("input_as", $input_as__OR__input_inner);
const $input_inner = /*@__PURE__*/ _const("input_inner", $input_as__OR__input_inner);
const $input$1 = ($scope, input) => {
	$input_as($scope, input.as);
	$input_inner($scope, input.inner);
	$input_label($scope, input.label);
	$input_note$1($scope, input.note);
};
const $input_label__closure = /*@__PURE__*/ _closure($inputas_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_note__closure = /*@__PURE__*/ _closure($inputas_content__input_note);
const $input_note$1 = /*@__PURE__*/ _const("input_note", $input_note__closure);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", 0, $input$1);

// tags/v:card.marko.register-default.js
_resumed["__tests__/tags/card.marko"] = card_default;

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
function $setup($scope) {
	$input_as($scope["#childScope/0"], frame_default);
	$input_inner($scope["#childScope/0"], card_default);
	$input_label($scope["#childScope/0"], "Note");
}
const $input_note = ($scope, input_note) => $input_note$1($scope["#childScope/0"], input_note);
const $input = ($scope, input) => $input_note($scope, input.note);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
