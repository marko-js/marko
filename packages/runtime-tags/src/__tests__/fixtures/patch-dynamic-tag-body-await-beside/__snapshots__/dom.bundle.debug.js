// tags/card.marko
const $template$1 = "<button class=toggle>toggle</button><!><!>";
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

// template.marko
const $template = "<main><!><!></main>";
const $walks = "D%b%l";
const $inputonCarddiv_content2__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#5", "input_note/8", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/template.marko/subscribers/input_note#7", 1);
const $inputonCarddiv_content2__setup = $inputonCarddiv_content2__input_note;
const $inputonCarddiv_content2 = /*@__PURE__*/ _content("__tests__/template.marko/content#4", "<b> </b>", "D ", $inputonCarddiv_content2__setup);
_content_closures_resume($inputonCarddiv_content2);
const $inputonCarddiv_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#2", "input_note/8", ($scope) => _text($scope["#text/0"], $scope._._.input_note), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_note#7", 0);
const $inputonCarddiv_content__setup = ($scope) => {
	$inputonCarddiv_content__input_note($scope);
	$inputonCarddiv_content__v($scope);
};
const $inputonCarddiv_content__v = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/v#3", "v/9", ($scope) => _text($scope["#text/1"], $scope._.v), 0, "__tests__/template.marko/subscribers/v#8", 0);
const $inputonCarddiv_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<em><!> <!></em>", "D%c%", $inputonCarddiv_content__setup);
_content_closures_resume($inputonCarddiv_content);
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputonCarddiv_content);
const $await_content__input_on = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_on#0", "input_on/7", ($scope) => $await_content__dynamicTag($scope, $scope._.input_on ? card_default : "div"));
const $await_content__setup = $await_content__input_on;
const $await_content__v__closure = /*@__PURE__*/ _closure($inputonCarddiv_content__v);
const $await_content__v = /*@__PURE__*/ _const("v", $await_content__v__closure);
const $await_content__$params = $await_content__v;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup = $await_content;
const $input_v = $await_promise;
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", $inputonCarddiv_content2);
const $input_on__closure = /*@__PURE__*/ _closure($await_content__input_on);
const $input_on = /*@__PURE__*/ _const("input_on", ($scope) => {
	$dynamicTag($scope, $scope.input_on ? card_default : "div");
	$input_on__closure($scope);
});
const $input = ($scope, input) => {
	$input_v($scope, input.v);
	$input_on($scope, input.on);
	$input_note($scope, input.note);
};
const $input_note__closure = /*@__PURE__*/ _closure($inputonCarddiv_content__input_note, $inputonCarddiv_content2__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
