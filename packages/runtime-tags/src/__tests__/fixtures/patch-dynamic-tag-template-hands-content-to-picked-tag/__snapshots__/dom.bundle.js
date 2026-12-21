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

// tags/wrap.marko
const $inputas_content__input_label = /*@__PURE__*/ _closure_get_setup("d1", 8, ($scope) => _text($scope.a, $scope._.g), 0, "d4", 0);
const $inputas_content__setup = ($scope) => {
	$inputas_content__input_label($scope);
	$inputas_content__input_note($scope);
};
const $inputas_content__input_note = /*@__PURE__*/ _closure_get_setup("d2", 9, ($scope) => _text($scope.b, $scope._.h), 0, "d5", 0);
const $inputas_content = /*@__PURE__*/ _content$1("d0", "<b><!>: <!></b>", "D%c%", $inputas_content__setup);
_content_closures_resume($inputas_content);

// tags/v:card.marko.register-default.js
_resumed.b = card_default;
