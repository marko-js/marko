// tags/fwd.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__content = /*@__PURE__*/ _register("b7", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $Wrap_content__if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__content);
const $Wrap_content__open = /*@__PURE__*/ _fill("b6", /*@__PURE__*/ _let(5, ($scope) => $Wrap_content__if($scope, $scope.f ? 0 : 1)));
const $Wrap_content__setup__script = _script("b3", ($scope) => _on($scope.a, "click", function() {
	$Wrap_content__open($scope, !$scope.f);
}));
const $globalppWrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $globalppWrap_content__input_content = /*@__PURE__*/ _closure_get_setup("b1", 6, ($scope) => $globalppWrap_content__dynamicTag($scope, $scope._.d), 0, "b5", 0);
const $globalppWrap_content = /*@__PURE__*/ _content$1("b0", "<!><!><!>", "b%", $globalppWrap_content__input_content);
_content_closures_resume($globalppWrap_content);

// template.marko
const $inputonFwddiv_content__input_note = /*@__PURE__*/ _closure_get_setup("a1", 5, ($scope) => _text($scope.a, $scope._.e), 0, "a2", 0);
const $inputonFwddiv_content = /*@__PURE__*/ _content$1("a0", "<em> </em>", "D ", $inputonFwddiv_content__input_note);
_content_closures_resume($inputonFwddiv_content);
