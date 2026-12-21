// tags/card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_head = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.f)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_head);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));

// template.marko
const $Head_content__input_note = /*@__PURE__*/ _closure_get_setup("a1", 6, ($scope) => _text($scope.a, $scope._.d), 0, "a2", 0);
const $Head_content = /*@__PURE__*/ _content$1("a0", "<b> </b>", "D ", $Head_content__input_note);
_content_closures_resume($Head_content);
