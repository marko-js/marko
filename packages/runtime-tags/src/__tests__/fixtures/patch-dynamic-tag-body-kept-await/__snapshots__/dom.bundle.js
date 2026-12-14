// tags/card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e), "b0");
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill_let("b2", 5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $await_content__input_note = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._._.f), "a0", ($scope) => $scope._._, "a4", 0);
const $await_content__setup = $await_content__input_note;
const $await_content__$params = ($scope, w) => _text($scope.b, w);
const $await_content = /*@__PURE__*/ _await_content(0, "<em><!> <!></em>", "D%c%", $await_content__setup);
const $inputonCarddiv_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $inputonCarddiv_content__input_w = /*@__PURE__*/ _closure_get(6, ($scope) => $inputonCarddiv_content__await_promise($scope, $scope._.e), "a2", 0, "a3", 0);
const $inputonCarddiv_content__setup = ($scope) => {
	$inputonCarddiv_content__input_w($scope);
	$await_content($scope);
};
const $inputonCarddiv_content = /*@__PURE__*/ _content$1("a1", "<!><!><!>", "b%", $inputonCarddiv_content__setup);
_content_closures_resume($inputonCarddiv_content);
