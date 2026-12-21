// tags/card.marko
const $template$2 = "<button>toggle</button><!><!>";
const $walks$2 = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/input_content#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content)));
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/card.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/card.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$2($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => $input_content($scope, input.content);
const $input_content = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$2, $walks$2, $setup$2, $input$1);

// tags/note.marko
const $template$1 = "<p>note</p>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
var note_default = /*@__PURE__*/ _template("__tests__/tags/note.marko", $template$1, "b");

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $Hello_content__input_name = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_name#2", "input_name/9", ($scope) => _text($scope["#text/1"], $scope._.input_name), 0, "__tests__/template.marko/subscribers/input_name#5", 0);
const $Hello_content__setup = ($scope) => {
	$Hello_content__input_name($scope);
	$Hello_content__greet($scope);
};
const $Hello_content__greet = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/greet#3", "greet/10", ($scope) => _text($scope["#text/0"], $scope._.greet()), 0, "__tests__/template.marko/subscribers/greet#6", 0);
const $Hello_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<b> </b> <i> </i>", "D lbD ", $Hello_content__setup);
_content_closures_resume($Hello_content);
const $greet2__closure = /*@__PURE__*/ _closure($Hello_content__greet);
const $greet2 = /*@__PURE__*/ _const("greet", $greet2__closure);
const $input_name__closure = /*@__PURE__*/ _closure($Hello_content__input_name);
const $input_name = /*@__PURE__*/ _const("input_name", ($scope) => {
	$greet2($scope, $greet($scope));
	$input_name__closure($scope);
});
const $Hello = ($scope, Hello) => $Hello_content2($scope, Hello.content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_card__OR__Hello_content = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_card+Hello_content#4", 8, ($scope) => $dynamicTag($scope, $scope.input_card ? card_default : note_default, ($_) => ({ content: $scope.Hello_content })));
const $Hello_content2 = /*@__PURE__*/ _const("Hello_content", $input_card__OR__Hello_content);
function $setup($scope) {
	$Hello($scope, { content: $Hello_content($scope) });
}
const $input_card = /*@__PURE__*/ _const("input_card", $input_card__OR__Hello_content);
const $input = ($scope, input) => {
	$input_name($scope, input.name);
	$input_card($scope, input.card);
};
const $greet = ($scope) => () => `Hi ${$scope.input_name}`;
_resumed[_filled_id("__tests__/template.marko/fn/$greet#0 input_name")] = $greet;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
