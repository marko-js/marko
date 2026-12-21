// card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("a2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<section><!></section>", "D%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $Card_content__input_label = /*@__PURE__*/ _closure_get_setup("b1", 4, ($scope) => _text($scope.a, $scope._.d), 0, "b2", 0);
const $Card_content = _content("b0", " ", " ", $Card_content__input_label);
