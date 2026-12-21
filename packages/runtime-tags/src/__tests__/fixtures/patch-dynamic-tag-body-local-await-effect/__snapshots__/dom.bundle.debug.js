// tags/card.marko
const $template$1 = "<button class=toggle>toggle</button><!><!>";
const $walks$1 = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/input_content#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content)));
const $if_content__setup$1 = $if_content__input_content;
const $if$1 = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup$1);
const $open = /*@__PURE__*/ _fill("__tests__/tags/card.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if$1($scope, $scope.open ? 0 : 1)));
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
const $template = "<main></main>";
const $walks = " b";
const $setup = ($_) => {};
const $inputonCarddiv_content__x = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/x#3", "x/10", ($scope) => _text($scope["#text/0"], $scope._._.x), ($scope) => $scope._._, "__tests__/template.marko/subscribers/x#10", 0);
const $inputonCarddiv_content__setup = ($scope) => {
	$inputonCarddiv_content__x($scope);
	$inputonCarddiv_content__v($scope);
};
const $inputonCarddiv_content__v = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/v#4", "v/11", ($scope) => _text($scope["#text/1"], $scope._.v), 0, "__tests__/template.marko/subscribers/v#11", 0);
const $inputonCarddiv_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<em><!> <!></em>", "D%c%", $inputonCarddiv_content__setup);
_content_closures_resume($inputonCarddiv_content);
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputonCarddiv_content);
const $await_content__input_on = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_on#1", "input_on/9", ($scope) => $await_content__dynamicTag($scope, $scope._._.input_on ? card_default : "div"), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_on#9", 0);
const $await_content__setup = $await_content__input_on;
const $await_content__v__closure = /*@__PURE__*/ _closure($inputonCarddiv_content__v);
const $await_content__v = /*@__PURE__*/ _const("v", $await_content__v__closure);
const $await_content__$params = $await_content__v;
const $if_content__x__closure = /*@__PURE__*/ _closure($inputonCarddiv_content__x);
const $if_content__x__script = _script_patch(_filled_id("__tests__/template.marko/effect/x#0 x"), ($scope) => _debug_el_read($scope["#div/0"]).textContent = $scope.x);
const $if_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	$if_content__x__closure($scope);
	$if_content__x__script($scope);
});
const $if_content__input_note = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_note#6", /*@__PURE__*/ _if_closure("#main/0", 0, ($scope) => $if_content__x($scope, $scope._.input_note + "!")));
const $if_content__setup = ($scope) => {
	$if_content__input_note._($scope);
	$if_content__input_v._($scope);
	$await_content($scope);
};
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<!><!><!>", "b%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $if_content__input_v = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_v#7", /*@__PURE__*/ _if_closure("#main/0", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_v)));
const $if = /*@__PURE__*/ _if("#main/0", "<div></div><!><!>", " b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_note($scope, input.note);
	$input_v($scope, input.v);
	$input_on($scope, input.on);
};
const $input_note = /*@__PURE__*/ _const("input_note", $if_content__input_note);
const $input_v = /*@__PURE__*/ _const("input_v", $if_content__input_v);
const $input_on__closure = /*@__PURE__*/ _closure($await_content__input_on);
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
