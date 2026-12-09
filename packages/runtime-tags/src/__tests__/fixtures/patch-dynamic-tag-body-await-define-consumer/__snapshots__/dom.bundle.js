// tags/keeper.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e), "c0");
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill_let("c2", 5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("c1", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// tags/card.marko
const $xKeeperdiv_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $xKeeperdiv_content__input_content = /*@__PURE__*/ _closure_get(5, ($scope) => $xKeeperdiv_content__dynamicTag($scope, $scope._._.d), "b1", ($scope) => $scope._._, "b3", 0);
const $xKeeperdiv_content = /*@__PURE__*/ _content$1("b0", "<!><!><!>", "b%", $xKeeperdiv_content__input_content);
_content_closures_resume($xKeeperdiv_content);

// template.marko
const $inputonCarddiv_content__input_note = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._.g), "a1", 0, "a2", 0);
const $inputonCarddiv_content = /*@__PURE__*/ _content$1("a0", "<em> </em>", "D ", $inputonCarddiv_content__input_note);
_content_closures_resume($inputonCarddiv_content);
