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
const $for_content__format__OR__unit = /*@__PURE__*/ _or(3, ($scope) => _text($scope["#text/0"], $scope._._.format($scope.unit)));
const $for_content__format = /*@__PURE__*/ _closure_get("format/10", $for_content__format__OR__unit, ($scope) => $scope._._);
const $for_content__setup = $for_content__format;
const $for_content__unit = /*@__PURE__*/ _const("unit", $for_content__format__OR__unit);
const $for_content__$params = $for_content__unit;
const $Units_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<b> </b>", "D ", $for_content__setup, $for_content__$params);
const $Units_content__units = /*@__PURE__*/ _closure_get("units/9", ($scope) => $Units_content__for($scope, [$scope._.units]));
const $Units_content__setup = $Units_content__units;
const $Units_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<!><!><!>", "b%", $Units_content__setup);
_content_closures_resume($Units_content);
const $units = /*@__PURE__*/ _const("units");
const $format2 = /*@__PURE__*/ _const("format");
const $Units = ($scope, Units) => $Units_content2($scope, Units.content);
function $setup($scope) {
	$units($scope, ["kg", "lb"]);
	$format2($scope, $format);
	$Units($scope, { content: $Units_content($scope) });
}
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_card__OR__Units_content = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_card+Units_content#2", 8, ($scope) => $dynamicTag($scope, $scope.input_card ? card_default : note_default, ($_) => ({ content: $scope.Units_content })));
const $Units_content2 = /*@__PURE__*/ _const("Units_content", $input_card__OR__Units_content);
const $input_card = /*@__PURE__*/ _const("input_card", $input_card__OR__Units_content);
const $input = ($scope, input) => $input_card($scope, input.card);
function $format(unit) {
	return unit.toUpperCase();
}
_resumed["__tests__/template.marko/fn/$format#0"] = $format;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
