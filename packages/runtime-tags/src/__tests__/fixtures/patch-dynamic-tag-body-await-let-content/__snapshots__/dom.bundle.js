// tags/keeper.marko
const $template = "<button class=toggle>toggle</button><!><!>";
const $walks = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("c2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("c1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("c0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_content($scope, input.content);
const $input_content = /*@__PURE__*/ _const(4, $if_content__input_content);
var keeper_default = /*@__PURE__*/ _template("c", $template, $walks, $setup, $input);

// tags/card.marko
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $await_content__x__OR__c = /*@__PURE__*/ _or_setup("b3", 4, ($scope) => $await_content__dynamicTag($scope, $scope.c ? keeper_default : "div", ($_) => ({ content: $scope.d })));
const $await_content__c = _fill("b2", /*@__PURE__*/ _let(3, $await_content__x__OR__c));

// template.marko
const $inputonCarddiv_content__input_note = /*@__PURE__*/ _closure_get_setup("a1", 7, ($scope) => _text($scope.a, $scope._.g), 0, "a3", 0);
const $inputonCarddiv_content = /*@__PURE__*/ _content$1("a0", "<em> </em>", "D ", $inputonCarddiv_content__input_note);
_content_closures_resume($inputonCarddiv_content);
