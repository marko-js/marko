// tags/card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $Card_content__greet = /*@__PURE__*/ _closure_get_setup("a3", 6, ($scope) => _text($scope.a, $scope._.f()), 0, "a5", 0);
const $Card_content = _content$1("a2", "<i> </i>", "D ", $Card_content__greet);
const $for_content__setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$selected($scope._, $scope.e);
}));
const $selected = _let(5, ($scope) => _text($scope.b, $scope.f));
const $greet = ($scope) => () => `Hi ${$scope.e}`;
_resumed[_filled_id("a0 e")] = $greet;
