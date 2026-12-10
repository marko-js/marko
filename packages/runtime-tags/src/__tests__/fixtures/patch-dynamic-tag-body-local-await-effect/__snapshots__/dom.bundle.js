// tags/card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e), "b0");
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill_let("b2", 5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $inputonCarddiv_content__x = /*@__PURE__*/ _closure_get(10, ($scope) => _text($scope.a, $scope._._.c), "a2", ($scope) => $scope._._, "a0", 0);
const $inputonCarddiv_content__setup = ($scope) => {
	$inputonCarddiv_content__x($scope);
	$inputonCarddiv_content__v($scope);
};
const $inputonCarddiv_content__v = /*@__PURE__*/ _closure_get(11, ($scope) => _text($scope.b, $scope._.c), "a3", 0, "a5", 0);
const $inputonCarddiv_content = /*@__PURE__*/ _content$1("a1", "<em><!> <!></em>", "D%c%", $inputonCarddiv_content__setup);
_content_closures_resume($inputonCarddiv_content);
const $if_content__x__script = _script_patch("a6 c", ($scope) => $scope.a.textContent = $scope.c);
