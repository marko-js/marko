// tags/card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// tags/panel.marko
const $inputonCarddiv_content__input_title = /*@__PURE__*/ _closure_get_setup("c1", 6, ($scope) => _text($scope.a, $scope._.e), 0, "c3", 0);
const $inputonCarddiv_content__setup = ($scope) => {
	$inputonCarddiv_content__input_title($scope);
	$inputonCarddiv_content__input_note($scope);
};
const $inputonCarddiv_content__input_note = /*@__PURE__*/ _closure_get_setup("c2", 7, ($scope) => _text($scope.b, $scope._.f), 0, "c4", 0);
const $inputonCarddiv_content = /*@__PURE__*/ _content$1("c0", "<b><!> <!></b>", "D%c%", $inputonCarddiv_content__setup);
_content_closures_resume($inputonCarddiv_content);
