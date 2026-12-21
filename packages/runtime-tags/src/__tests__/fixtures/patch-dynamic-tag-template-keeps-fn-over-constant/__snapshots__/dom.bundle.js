// tags/card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $Units_content__input_unit__OR__label = /*@__PURE__*/ _or_setup("a5", 1, ($scope) => _text($scope.a, $scope._.g($scope._.d)));
const $Units_content__input_unit = /*@__PURE__*/ _closure_get_setup("a2", 10, $Units_content__input_unit__OR__label, 0, "a4", 0);
const $Units_content__setup = ($scope) => {
	$Units_content__input_unit($scope);
	$Units_content__label($scope);
};
const $Units_content__label = /*@__PURE__*/ _closure_get(11, $Units_content__input_unit__OR__label);
const $Units_content = /*@__PURE__*/ _content$1("a1", "<b> </b>", "D ", $Units_content__setup);
_content_closures_resume($Units_content);
const $label = ($scope) => (unit) => $scope.f[unit];
_resumed.a0 = $label;
