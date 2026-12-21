// tags/card.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/input_content#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content)));
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $open = _fill_resume("__tests__/tags/card.marko/fill/open#0", /*@__PURE__*/ _fill_let("open/4", ($scope) => $if($scope, $scope.open ? 0 : 1)));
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
const $inputtagCard_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#2", "input_note/9", ($scope) => _text($scope["#text/0"], $scope._._.input_note), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_note#5", 0);
const $inputtagCard_content__setup = ($scope) => {
	$inputtagCard_content__input_note($scope);
	$inputtagCard_content__v($scope);
};
const $inputtagCard_content__v = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/v#3", "v/10", ($scope) => _text($scope["#text/1"], $scope._.v), 0, "__tests__/template.marko/subscribers/v#6", 0);
const $inputtagCard_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<em><!> <!></em>", "D%c%", $inputtagCard_content__setup);
_content_closures_resume($inputtagCard_content);
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputtagCard_content);
const $await_content__input_tag = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_tag#0", "input_tag/8", ($scope) => $await_content__dynamicTag($scope, $scope._.input_tag || card_default));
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
