// tags/card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.d), "b0");
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__input_content);
const $open = _fill_let("b1", 4, ($scope) => $if($scope, $scope.e ? 0 : 1));

// template.marko
const $inputtagCard_content__input_note = /*@__PURE__*/ _closure_get(9, ($scope) => _text($scope.a, $scope._._.g), "a1", ($scope) => $scope._._, "a5", 0);
const $inputtagCard_content__setup = ($scope) => {
	$inputtagCard_content__input_note($scope);
	$inputtagCard_content__v($scope);
};
const $inputtagCard_content__v = /*@__PURE__*/ _closure_get(10, ($scope) => _text($scope.b, $scope._.c), "a2", 0, "a4", 0);
const $inputtagCard_content = /*@__PURE__*/ _content$1("a0", "<em><!> <!></em>", "D%c%", $inputtagCard_content__setup);
_content_closures_resume($inputtagCard_content);
