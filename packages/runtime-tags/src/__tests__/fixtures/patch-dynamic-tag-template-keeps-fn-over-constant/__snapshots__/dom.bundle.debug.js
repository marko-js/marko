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
const $Units_content__input_unit__OR__label = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_unit+label#5", 1, ($scope) => _text($scope["#text/0"], $scope._.label($scope._.input_unit)));
const $Units_content__input_unit = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_unit#2", "input_unit/10", $Units_content__input_unit__OR__label, 0, "__tests__/template.marko/subscribers/input_unit#4", 0);
const $Units_content__setup = ($scope) => {
	$Units_content__input_unit($scope);
	$Units_content__label($scope);
};
const $Units_content__label = /*@__PURE__*/ _closure_get("label/11", $Units_content__input_unit__OR__label);
const $Units_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<b> </b>", "D ", $Units_content__setup);
_content_closures_resume($Units_content);
const $label2 = /*@__PURE__*/ _const("label");
const $names = /*@__PURE__*/ _const("names", ($scope) => $label2($scope, $label($scope)));
const $Units = ($scope, Units) => $Units_content2($scope, Units.content);
function $setup($scope) {
	$names($scope, {
		kg: "Kilos",
		lb: "Pounds"
	});
	$Units($scope, { content: $Units_content($scope) });
}
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_card__OR__Units_content = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_card+Units_content#3", 9, ($scope) => $dynamicTag($scope, $scope.input_card ? card_default : note_default, ($_) => ({ content: $scope.Units_content })));
const $Units_content2 = /*@__PURE__*/ _const("Units_content", $input_card__OR__Units_content);
const $input_card = /*@__PURE__*/ _const("input_card", $input_card__OR__Units_content);
const $input = ($scope, input) => {
	$input_unit($scope, input.unit);
	$input_card($scope, input.card);
};
const $input_unit__closure = /*@__PURE__*/ _closure($Units_content__input_unit);
const $input_unit = /*@__PURE__*/ _const("input_unit", $input_unit__closure);
const $label = ($scope) => (unit) => $scope.names[unit];
_resumed["__tests__/template.marko/fn/$label#0"] = $label;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
