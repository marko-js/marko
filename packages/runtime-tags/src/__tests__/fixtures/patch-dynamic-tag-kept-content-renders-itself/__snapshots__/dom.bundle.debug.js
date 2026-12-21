// tags/card.marko
const $template$1 = "<button>toggle</button><!><!>";
const $walks$1 = " b%c";
const $if_content__dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/input_content#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag$1($scope, $scope._.input_content, ($_) => ({ depth: 1 }))));
const $if_content__setup$1 = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup$1);
const $open = /*@__PURE__*/ _fill("__tests__/tags/card.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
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
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_flat__OR__Tree__OR__depth = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_flat+Tree+depth#8", 1, ($scope) => $if_content__dynamicTag($scope, $scope._._.input_flat ? "hr" : $scope._._.Tree, ($_) => ({ depth: $scope._.depth - 1 })), 2);
const $if_content__input_flat = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_flat#2", "input_flat/9", $if_content__input_flat__OR__Tree__OR__depth, ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_flat#6", 0);
const $if_content__setup = ($scope) => {
	$if_content__input_flat($scope);
	$if_content__Tree($scope);
	$if_content__depth._($scope);
};
const $if_content__Tree = /*@__PURE__*/ _closure_get("Tree/10", $if_content__input_flat__OR__Tree__OR__depth, ($scope) => $scope._._);
const $if_content__depth = /*@__PURE__*/ _register("__tests__/template.marko/setup/depth#7", /*@__PURE__*/ _if_closure("#text/1", 0, $if_content__input_flat__OR__Tree__OR__depth));
const $Tree_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#1", "input_note/8", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/template.marko/subscribers/input_note#4", 0);
const $Tree_content__setup = $Tree_content__input_note;
const $Tree_content__if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $Tree_content__depth = /*@__PURE__*/ _const("depth", ($scope) => {
	$Tree_content__if($scope, $scope.depth ? 0 : 1);
	$if_content__depth($scope);
});
const $Tree_content__$params = ($scope, $params2) => $Tree_content__depth($scope, $params2[0].depth);
const $Tree_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<i> </i><!><!>", "D l%", $Tree_content__setup, $Tree_content__$params);
_content_closures_resume($Tree_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_plain__OR__Tree = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_plain+Tree#3", 7, ($scope) => $dynamicTag($scope, $scope.input_plain ? "div" : card_default, ($_) => ({ content: $scope.Tree })));
const $Tree = /*@__PURE__*/ _const("Tree", $input_plain__OR__Tree);
function $setup($scope) {
	$Tree($scope, { content: $Tree_content($scope) });
}
const $input_plain = /*@__PURE__*/ _const("input_plain", $input_plain__OR__Tree);
const $input = ($scope, input) => {
	$input_note($scope, input.note);
	$input_flat($scope, input.flat);
	$input_plain($scope, input.plain);
};
const $input_note__closure = /*@__PURE__*/ _closure($Tree_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
const $input_flat__closure = /*@__PURE__*/ _closure($if_content__input_flat);
const $input_flat = /*@__PURE__*/ _const("input_flat", $input_flat__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
