// tags/card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $rowcardCarddiv_content__row_label = /*@__PURE__*/ _closure_get_setup("a2", 7, ($scope) => _text($scope.a, $scope._._.f), ($scope) => $scope._._, "a6", 0);
const $rowcardCarddiv_content__setup = ($scope) => {
	$rowcardCarddiv_content__row_label($scope);
	$rowcardCarddiv_content__v($scope);
};
const $rowcardCarddiv_content__v = /*@__PURE__*/ _closure_get_setup("a3", 8, ($scope) => _text($scope.b, $scope._.c), 0, "a7", 0);
const $rowcardCarddiv_content = /*@__PURE__*/ _content$1("a1", "<b><!> <!></b>", "D%c%", $rowcardCarddiv_content__setup);
_content_closures_resume($rowcardCarddiv_content);
