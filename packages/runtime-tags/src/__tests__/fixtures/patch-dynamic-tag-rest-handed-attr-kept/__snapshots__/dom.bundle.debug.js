// tags/card.marko
const $template$2 = "<button>toggle</button><!><!>";
const $walks$2 = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_head = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/input_head#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_head)));
const $if_content__setup = $if_content__input_head;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/card.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/6", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/card.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$2($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input_title = ($scope, input_title) => _attr($scope["#button/0"], "title", input_title);
const $input$2 = ($scope, input) => {
	$input_title($scope, input.title);
	$input_head($scope, input.head);
};
const $input_head = /*@__PURE__*/ _const("input_head", $if_content__input_head);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$2, $walks$2, $setup$2, $input$2);

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_as__OR__rest = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/as+rest#0", 5, ($scope) => $dynamicTag($scope, $scope.as, ($_) => $scope.rest));
const $as = /*@__PURE__*/ _const("as", $input_as__OR__rest);
const $rest = /*@__PURE__*/ _const("rest", $input_as__OR__rest);
const $input$1 = ($scope, input) => {
	$rest($scope, (({ as, ...rest }) => rest)(input));
	$as($scope, input.as);
};
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $Head_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#1", "input_note/6", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/template.marko/subscribers/input_note#2", 0);
const $Head_content__setup = $Head_content__input_note;
const $Head_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<b> </b>", "D ", $Head_content__setup);
_content_closures_resume($Head_content);
const $Head = ($scope, Head) => $rest($scope["#childScope/0"], {
	title: "t",
	head: Head
});
function $setup($scope) {
	$Head($scope, { content: $Head_content($scope) });
}
const $input_plain = ($scope, input_plain) => $as($scope["#childScope/0"], input_plain ? "div" : card_default);
const $input = ($scope, input) => {
	$input_note($scope, input.note);
	$input_plain($scope, input.plain);
};
const $input_note__closure = /*@__PURE__*/ _closure($Head_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
