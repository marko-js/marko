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
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content__$params = ($scope, part) => $for_content__dynamicTag($scope, part);
const $inputinner_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<p><!></p>", "D%", 0, $for_content__$params);
const $inputinner_content__parts = /*@__PURE__*/ _closure_get_setup("c1", 6, ($scope) => $inputinner_content__for($scope, [$scope._.f]), 0, "c2", 0);
const $inputinner_content = /*@__PURE__*/ _content$1("c0", "<!><!><!>", "b%", $inputinner_content__parts);
_content_closures_resume($inputinner_content);

// tags/wrap.marko
const $inputas_content__input_note = /*@__PURE__*/ _closure_get_setup("e1", 7, ($scope) => _text($scope.a, $scope._.g), 0, "e3", 0);
const $inputas_content = /*@__PURE__*/ _content$1("e0", "<b> </b>", "D ", $inputas_content__input_note);
_content_closures_resume($inputas_content);

// tags/v:card.marko.register-default.js
_resumed.b = card_default;
