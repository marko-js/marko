// tags/later.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__Content = /*@__PURE__*/ _register("b3", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.d)));
const $await_content__if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__Content);
const $await_content__open = /*@__PURE__*/ _fill("b2", /*@__PURE__*/ _let(4, ($scope) => $await_content__if($scope, $scope.e ? 0 : 1)));
const $await_content__setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$await_content__open($scope, !$scope.e);
}));

// template.marko
const $inputonLaterdiv_content__input_note = /*@__PURE__*/ _closure_get_setup("a1", 5, ($scope) => _text($scope.a, $scope._.e), 0, "a2", 0);
const $inputonLaterdiv_content = /*@__PURE__*/ _content$1("a0", "<b> </b>", "D ", $inputonLaterdiv_content__input_note);
_content_closures_resume($inputonLaterdiv_content);
