// tags/card.marko
const $inputcontent_content = _content$1("b0", "<i>x</i>");

// tags/keeper.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e), "c0");
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill_let("c2", 5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("c1", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $inputonKeeperdiv_content__input_note = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._._.f), "a1", ($scope) => $scope._._, "a4", 0);
const $inputonKeeperdiv_content = /*@__PURE__*/ _content$1("a0", "<em> </em>", "D ", $inputonKeeperdiv_content__input_note);
_content_closures_resume($inputonKeeperdiv_content);
