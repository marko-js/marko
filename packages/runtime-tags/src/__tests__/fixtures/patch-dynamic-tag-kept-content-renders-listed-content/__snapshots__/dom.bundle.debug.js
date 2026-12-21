// tags/card.marko
const $template$4 = "<button>toggle</button><!><!>";
const $walks$4 = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/input_content#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content)));
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/card.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/card.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$4($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input$4 = ($scope, input) => $input_content$2($scope, input.content);
const $input_content$2 = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$4, $walks$4, $setup$4, $input$4);

// tags/frame.marko
const $template$3 = "<!><!><!>";
const $walks$3 = "b%c";
const $setup$3 = ($_) => {};
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content__$params = ($scope, part) => $for_content__dynamicTag($scope, part);
const $inputinner_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<p><!></p>", "D%", 0, $for_content__$params);
const $inputinner_content__parts = /*@__PURE__*/ _closure_get_setup("__tests__/tags/frame.marko/subscribe/parts#1", "parts/6", ($scope) => $inputinner_content__for($scope, [$scope._.parts]), 0, "__tests__/tags/frame.marko/subscribers/parts#2", 0);
const $inputinner_content__setup = $inputinner_content__parts;
const $inputinner_content = /*@__PURE__*/ _content("__tests__/tags/frame.marko/content#0", "<!><!><!>", "b%", $inputinner_content__setup);
_content_closures_resume($inputinner_content);
const $parts__closure = /*@__PURE__*/ _closure($inputinner_content__parts);
const $parts = /*@__PURE__*/ _const("parts", $parts__closure);
const $input_content$1 = ($scope, input_content) => $parts($scope, [input_content, input_content]);
const $dynamicTag$2 = /*@__PURE__*/ _dynamic_tag("#text/0", $inputinner_content);
const $input_inner$1 = $dynamicTag$2;
const $input$3 = ($scope, input) => {
	$input_content$1($scope, input.content);
	$input_inner$1($scope, input.inner);
};
var frame_default = /*@__PURE__*/ _template("__tests__/tags/frame.marko", $template$3, "b%c", 0, $input$3);

// tags/plain.marko
const $template$2 = "<div><!></div>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag$1;
const $input$2 = ($scope, input) => $input_content($scope, input.content);
var plain_default = /*@__PURE__*/ _template("__tests__/tags/plain.marko", $template$2, "D%l", 0, $input$2);

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $inputas_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrap.marko/subscribe/input_note#1", "input_note/7", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/tags/wrap.marko/subscribers/input_note#3", 0);
const $inputas_content__setup = $inputas_content__input_note;
const $inputas_content = /*@__PURE__*/ _content("__tests__/tags/wrap.marko/content#0", "<b> </b>", "D ", $inputas_content__setup);
_content_closures_resume($inputas_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputas_content);
const $input_as__OR__input_inner = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_as+input_inner#2", 5, ($scope) => $dynamicTag($scope, $scope.input_as, ($_) => ({ inner: $scope.input_inner })));
const $input_as = /*@__PURE__*/ _const("input_as", $input_as__OR__input_inner);
const $input_inner = /*@__PURE__*/ _const("input_inner", $input_as__OR__input_inner);
const $input$1 = ($scope, input) => {
	$input_as($scope, input.as);
	$input_inner($scope, input.inner);
	$input_note$1($scope, input.note);
};
const $input_note__closure = /*@__PURE__*/ _closure($inputas_content__input_note);
const $input_note$1 = /*@__PURE__*/ _const("input_note", $input_note__closure);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", 0, $input$1);

// tags/v:card.marko.register-default.js
_resumed["__tests__/tags/card.marko"] = card_default;

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $input_framed = ($scope, input_framed) => $input_as($scope["#childScope/0"], input_framed ? frame_default : plain_default);
function $setup($scope) {
	$input_inner($scope["#childScope/0"], card_default);
}
const $input_note = ($scope, input_note) => $input_note$1($scope["#childScope/0"], input_note);
const $input = ($scope, input) => {
	$input_framed($scope, input.framed);
	$input_note($scope, input.note);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
