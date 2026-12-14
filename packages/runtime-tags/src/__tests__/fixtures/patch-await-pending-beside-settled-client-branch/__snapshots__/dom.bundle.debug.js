// tags/card.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content), "__tests__/tags/card.marko_1_input_content#0:3/setup");
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $open = _fill_let_resume("__tests__/tags/card.marko_0_open#4/fill", "open/4", ($scope) => $if($scope, $scope.open ? 0 : 1));
function $setup$1($scope) {
	$open($scope, true);
}
const $input$1 = ($scope, input) => $input_content($scope, input.content);
const $input_content = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $await_content2__$params = ($scope, w) => _text($scope["#text/0"], w);
const $inputtagCard_content__input_note = /*@__PURE__*/ _closure_get("input_note/9", ($scope) => _text($scope["#text/0"], $scope._._.input_note), "__tests__/template.marko_2_input_note#0:6/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_note#6/subscribers", 0);
const $inputtagCard_content__setup = ($scope) => {
	$inputtagCard_content__input_note($scope);
	$inputtagCard_content__v($scope);
};
const $inputtagCard_content__v = /*@__PURE__*/ _closure_get("v/10", ($scope) => _text($scope["#text/1"], $scope._.v), "__tests__/template.marko_2_v#1:2/subscribe", 0, "__tests__/template.marko_1_v#2/subscribers", 0);
const $inputtagCard_content = /*@__PURE__*/ _content("__tests__/template.marko_2*content", "<em><!> <!></em>", "D%c%", $inputtagCard_content__setup);
_content_closures_resume($inputtagCard_content);
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputtagCard_content);
const $await_content__input_tag = /*@__PURE__*/ _closure_get("input_tag/8", ($scope) => $await_content__dynamicTag($scope, $scope._.input_tag || card_default), "__tests__/template.marko_1_input_tag#0:5/subscribe");
const $await_content__setup = $await_content__input_tag;
const $await_content__v__closure = /*@__PURE__*/ _closure($inputtagCard_content__v);
const $await_content__v = /*@__PURE__*/ _const("v", $await_content__v__closure);
const $await_content__$params = $await_content__v;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
function $setup($scope) {
	$await_content($scope);
	$await_content2($scope);
}
const $input_v = $await_promise;
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", " ", " ");
const $await_promise2 = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $input_w = $await_promise2;
const $input = ($scope, input) => {
	$input_v($scope, input.v);
	$input_tag($scope, input.tag);
	$input_note($scope, input.note);
	$input_w($scope, input.w);
};
const $input_tag__closure = /*@__PURE__*/ _closure($await_content__input_tag);
const $input_tag = /*@__PURE__*/ _const("input_tag", $input_tag__closure);
const $input_note__closure = /*@__PURE__*/ _closure($inputtagCard_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
