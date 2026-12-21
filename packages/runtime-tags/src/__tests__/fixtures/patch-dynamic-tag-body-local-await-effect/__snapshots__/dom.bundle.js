// tags/card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $inputonCarddiv_content__x = /*@__PURE__*/ _closure_get_setup("a3", 10, ($scope) => _text($scope.a, $scope._._.c), ($scope) => $scope._._, "a10", 0);
const $inputonCarddiv_content__setup = ($scope) => {
	$inputonCarddiv_content__x($scope);
	$inputonCarddiv_content__v($scope);
};
const $inputonCarddiv_content__v = /*@__PURE__*/ _closure_get_setup("a4", 11, ($scope) => _text($scope.b, $scope._.c), 0, "a11", 0);
const $inputonCarddiv_content = /*@__PURE__*/ _content$1("a2", "<em><!> <!></em>", "D%c%", $inputonCarddiv_content__setup);
_content_closures_resume($inputonCarddiv_content);
const $if_content__x__script = _script_patch(_filled_id("a0 c"), ($scope) => $scope.a.textContent = $scope.c);
