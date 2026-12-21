// tags/gives.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = ($_) => {};
const $input_content$1 = /*@__PURE__*/ _const("input_content", ($scope) => _return($scope, $scope.input_content));
const $input$2 = ($scope, input) => $input_content$1($scope, input.content);
var gives_default = /*@__PURE__*/ _template("__tests__/tags/gives.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/card.marko
const $template$1 = "<button>open</button><!><!>";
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
	$open($scope, false);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => $input_content($scope, input.content);
const $input_content = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b1b%c";
const $setup = ($_) => {};
_dynamic_tag_var_resume("#text/0");
const $if_content__Piece = /*@__PURE__*/ _register("__tests__/template.marko/setup/Piece#5", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_content($scope["#childScope/0"], $scope._.Piece)));
const $if_content__setup = ($scope) => {
	$if_content__Piece._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $inputonGivesdiv_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#2", "input_note/8", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/template.marko/subscribers/input_note#3", 0);
const $inputonGivesdiv_content__setup = $inputonGivesdiv_content__input_note;
const $inputonGivesdiv_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<b> </b>", "D ", $inputonGivesdiv_content__setup);
_content_closures_resume($inputonGivesdiv_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputonGivesdiv_content, ($_) => $Piece);
const $Piece = _var_resume("__tests__/template.marko/var/Piece#0", /*@__PURE__*/ _fill("__tests__/template.marko/var/Piece#0", /*@__PURE__*/ _const("Piece", $if_content__Piece)));
const $if = /*@__PURE__*/ _if("#text/2", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1), $if_content__setup);
const $input_on = ($scope, input_on) => {
	$dynamicTag($scope, input_on ? gives_default : "div");
	$if($scope, input_on ? 0 : 1);
};
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_note($scope, input.note);
};
const $input_note__closure = /*@__PURE__*/ _closure($inputonGivesdiv_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
