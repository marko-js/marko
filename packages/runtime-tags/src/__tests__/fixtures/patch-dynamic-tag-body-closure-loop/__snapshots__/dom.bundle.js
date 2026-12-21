// tags/card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// tags/heading.marko
const $inputtype_content__input_n = /*@__PURE__*/ _closure_get_setup("c3", 5, ($scope) => _text($scope.b, $scope._._.d), ($scope) => $scope._._, "c6", 0);
const $inputtype_content__setup = ($scope) => {
	$inputtype_content__input_n($scope);
	$inputtype_content__i($scope);
};
const $inputtype_content__i = /*@__PURE__*/ _closure_get_setup("c4", 7, ($scope) => _text($scope.a, $scope._.b), 0, "c7", 0);
const $inputtype_content = /*@__PURE__*/ _content$1("c2", "item <!> of <!>", "b%c%", $inputtype_content__setup);
_content_closures_resume($inputtype_content);
