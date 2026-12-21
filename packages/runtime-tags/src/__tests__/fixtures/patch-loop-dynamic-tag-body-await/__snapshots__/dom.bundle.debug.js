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
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $rowcardCarddiv_content__row_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/row_label#2", "row_label/7", ($scope) => _text($scope["#text/0"], $scope._._.row_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/row_label#6", 0);
const $rowcardCarddiv_content__setup = ($scope) => {
	$rowcardCarddiv_content__row_label($scope);
	$rowcardCarddiv_content__v($scope);
};
const $rowcardCarddiv_content__v = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/v#3", "v/8", ($scope) => _text($scope["#text/1"], $scope._.v), 0, "__tests__/template.marko/subscribers/v#7", 0);
const $rowcardCarddiv_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<b><!> <!></b>", "D%c%", $rowcardCarddiv_content__setup);
_content_closures_resume($rowcardCarddiv_content);
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $rowcardCarddiv_content);
const $await_content__row_card = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/row_card#0", "row_card/6", ($scope) => $await_content__dynamicTag($scope, $scope._.row_card ? card_default : "div"));
const $await_content__setup = $await_content__row_card;
const $await_content__v__closure = /*@__PURE__*/ _closure($rowcardCarddiv_content__v);
const $await_content__v = /*@__PURE__*/ _const("v", $await_content__v__closure);
const $await_content__$params = $await_content__v;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $for_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $for_content__setup = $await_content;
const $for_content__$params = ($scope, row) => {
	$for_content__await_promise($scope, row?.p);
	$for_content__row_card($scope, row?.card);
	$for_content__row_label($scope, row?.label);
};
const $for_content__row_card__closure = /*@__PURE__*/ _closure($await_content__row_card);
const $for_content__row_card = /*@__PURE__*/ _const("row_card", $for_content__row_card__closure);
const $for_content__row_label__closure = /*@__PURE__*/ _closure($rowcardCarddiv_content__row_label);
const $for_content__row_label = /*@__PURE__*/ _const("row_label", $for_content__row_label__closure);
const $for = /*@__PURE__*/ _for_of("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows, "id"]);
const $input = ($scope, input) => $input_rows($scope, input.rows);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
