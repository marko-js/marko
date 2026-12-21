// tags/card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b1", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.d)));
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__input_content);
const $open = _fill("b0", /*@__PURE__*/ _let(4, ($scope) => $if($scope, $scope.e ? 0 : 1)));

// template.marko
const $inputtagCard_content__input_note = /*@__PURE__*/ _closure_get_setup("a2", 9, ($scope) => _text($scope.a, $scope._._.g), ($scope) => $scope._._, "a5", 0);
const $inputtagCard_content__setup = ($scope) => {
	$inputtagCard_content__input_note($scope);
	$inputtagCard_content__v($scope);
};
const $inputtagCard_content__v = /*@__PURE__*/ _closure_get_setup("a3", 10, ($scope) => _text($scope.b, $scope._.c), 0, "a6", 0);
const $inputtagCard_content = /*@__PURE__*/ _content$1("a1", "<em><!> <!></em>", "D%c%", $inputtagCard_content__setup);
_content_closures_resume($inputtagCard_content);
