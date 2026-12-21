// tags/frame.marko
const $template$3 = "<!><!><!>";
const $walks$3 = "b%c";
const $setup$3 = ($_) => {};
function fail(piece) {
	throw { piece };
}
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content$1 = ($scope, input_content) => $dynamicTag($scope, fail(input_content));
const $input$2 = ($scope, input) => $input_content$1($scope, input.content);
var frame_default = /*@__PURE__*/ _template("__tests__/tags/frame.marko", $template$3, "b%c", $setup$3, $input$2);

// tags/plain.marko
const $template$2 = "<p>none</p>";
const $walks$2 = "b";
const $setup$2 = ($_) => {};
var plain_default = /*@__PURE__*/ _template("__tests__/tags/plain.marko", $template$2, "b");

// tags/card.marko
const $template$1 = "<button>open</button><!><!>";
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
	$open($scope, false);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => $input_content($scope, input.content);
const $input_content = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $catch_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $catch_content__$params = ($scope, err) => $input_content($scope["#childScope/0"], err?.piece);
const $catch_content = _content_resume("__tests__/template.marko/content#3", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1), $catch_content__setup, $catch_content__$params);
const $try_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $try_content__input_on__OR__Label = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+Label#6", 1, ($scope) => $try_content__dynamicTag($scope, $scope._.input_on ? frame_default : plain_default, ($_) => ({ content: $scope._.Label })));
const $try_content__input_on = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_on#2", "input_on/7", $try_content__input_on__OR__Label);
const $try_content__setup = ($scope) => {
	$try_content__input_on($scope);
	$try_content__Label($scope);
};
const $try_content__Label = /*@__PURE__*/ _closure_get("Label/8", $try_content__input_on__OR__Label);
const $Label_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#1", "input_note/6", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/template.marko/subscribers/input_note#4", 0);
const $Label_content__setup = $Label_content__input_note;
const $Label_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<b> </b>", "D ", $Label_content__setup);
_content_closures_resume($Label_content);
const $Label = /*@__PURE__*/ _const("Label");
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$Label($scope, { content: $Label_content($scope) });
	$try($scope);
}
const $input = ($scope, input) => {
	$input_note($scope, input.note);
	$input_on($scope, input.on);
};
const $input_note__closure = /*@__PURE__*/ _closure($Label_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
const $input_on__closure = /*@__PURE__*/ _closure($try_content__input_on);
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
