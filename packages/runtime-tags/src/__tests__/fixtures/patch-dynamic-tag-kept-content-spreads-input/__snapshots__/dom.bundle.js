// tags/card.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
function $setup($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_content($scope, input.content);
const $input_content = /*@__PURE__*/ _const(4, $if_content__input_content);
var card_default = /*@__PURE__*/ _template("b", $template, $walks, $setup, $input);

// tags/frame.marko
const $inner_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $inner_content__rest__OR__input_wide = /*@__PURE__*/ _or_setup("c5", 1, ($scope) => $inner_content__dynamicTag($scope, $scope._.f ? "p" : "div", ($_) => $scope._.e));
const $inner_content__rest = /*@__PURE__*/ _closure_get_setup("c1", 6, $inner_content__rest__OR__input_wide, 0, "c3", 0);
const $inner_content__setup = ($scope) => {
	$inner_content__rest($scope);
	$inner_content__input_wide($scope);
};
const $inner_content__input_wide = /*@__PURE__*/ _closure_get_setup("c2", 7, $inner_content__rest__OR__input_wide, 0, "c4", 0);
const $inner_content = /*@__PURE__*/ _content$1("c0", "<!><!><!>", "b%", $inner_content__setup);
_content_closures_resume($inner_content);

// tags/wrap.marko
const $Note_content__input_note = /*@__PURE__*/ _closure_get_setup("d1", 8, ($scope) => _text($scope.a, $scope._.d), 0, "d3", 0);
const $Note_content = /*@__PURE__*/ _content$1("d0", "<b> </b>", "D ", $Note_content__input_note);
_content_closures_resume($Note_content);

// tags/v:card.marko.register-default.js
_resumed.b = card_default;
