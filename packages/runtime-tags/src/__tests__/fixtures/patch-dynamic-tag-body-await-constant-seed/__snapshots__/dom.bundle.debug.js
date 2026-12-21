// template.marko
const $template = "<main></main>";
const $walks = " b";
const $setup = ($_) => {};
const $if_content__input_on = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_on#1", /*@__PURE__*/ _if_closure("#main/0", 0, ($scope) => $input_on$1($scope["#childScope/0"], $scope._.input_on)));
const $if_content__setup = ($scope) => {
	$if_content__input_on._($scope);
	$if_content__input_v._($scope);
	$setup$1($scope["#childScope/0"]);
	$input_note($scope["#childScope/0"], "n");
};
const $if_content__input_v = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_v#2", /*@__PURE__*/ _if_closure("#main/0", 0, ($scope) => $input_v$1($scope["#childScope/0"], $scope._.input_v)));
const $if = /*@__PURE__*/ _if("#main/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_on($scope, input.on);
	$input_v($scope, input.v);
};
const $input_on = /*@__PURE__*/ _const("input_on", $if_content__input_on);
const $input_v = /*@__PURE__*/ _const("input_v", $if_content__input_v);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);

// tags/keeper.marko
const $template$1 = "<button class=toggle>toggle</button><!><!>";
const $walks$1 = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/keeper.marko/setup/input_content#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content)));
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/keeper.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/keeper.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$1($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => $input_content($scope, input.content);
const $input_content = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var keeper_default = /*@__PURE__*/ _template("__tests__/tags/keeper.marko", $template$1, $walks$1, $setup$1, $input$1);

// tags/card.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $inputonKeeperdiv_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/tags/card.marko/subscribe/input_note#2", "input_note/7", ($scope) => _text($scope["#text/0"], $scope._._.input_note), ($scope) => $scope._._, "__tests__/tags/card.marko/subscribers/input_note#5", 0);
const $inputonKeeperdiv_content__setup = ($scope) => {
	$inputonKeeperdiv_content__input_note($scope);
	$inputonKeeperdiv_content__v($scope);
};
const $inputonKeeperdiv_content__v = /*@__PURE__*/ _closure_get_setup("__tests__/tags/card.marko/subscribe/v#3", "v/8", ($scope) => _text($scope["#text/1"], $scope._.v), 0, "__tests__/tags/card.marko/subscribers/v#6", 0);
const $inputonKeeperdiv_content = /*@__PURE__*/ _content("__tests__/tags/card.marko/content#1", "<em><!> <!></em>", "D%c%", $inputonKeeperdiv_content__setup);
_content_closures_resume($inputonKeeperdiv_content);
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputonKeeperdiv_content);
const $await_content__input_on = /*@__PURE__*/ _closure_get_setup("__tests__/tags/card.marko/subscribe/input_on#0", "input_on/6", ($scope) => $await_content__dynamicTag($scope, $scope._.input_on ? keeper_default : "div"));
const $await_content__setup = $await_content__input_on;
const $await_content__v__closure = /*@__PURE__*/ _closure($inputonKeeperdiv_content__v);
const $await_content__v = /*@__PURE__*/ _const("v", $await_content__v__closure);
const $await_content__$params = $await_content__v;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup = $await_content;
const $input_v = $await_promise;
const $input = ($scope, input) => {
	$input_v($scope, input.v);
	$input_on($scope, input.on);
	$input_note($scope, input.note);
};
const $input_on__closure = /*@__PURE__*/ _closure($await_content__input_on);
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__closure);
const $input_note__closure = /*@__PURE__*/ _closure($inputonKeeperdiv_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template, "b%c", $setup, $input);
