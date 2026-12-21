// tags/card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $Hello_content__input_name = /*@__PURE__*/ _closure_get_setup("a2", 9, ($scope) => _text($scope.b, $scope._.d), 0, "a5", 0);
const $Hello_content__setup = ($scope) => {
	$Hello_content__input_name($scope);
	$Hello_content__greet($scope);
};
const $Hello_content__greet = /*@__PURE__*/ _closure_get_setup("a3", 10, ($scope) => _text($scope.a, $scope._.f()), 0, "a6", 0);
const $Hello_content = /*@__PURE__*/ _content$1("a1", "<b> </b> <i> </i>", "D lbD ", $Hello_content__setup);
_content_closures_resume($Hello_content);
const $greet = ($scope) => () => `Hi ${$scope.d}`;
_resumed[_filled_id("a0 d")] = $greet;
