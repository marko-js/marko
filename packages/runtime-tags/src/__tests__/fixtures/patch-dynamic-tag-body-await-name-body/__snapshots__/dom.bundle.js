// tags/card.marko
const $inputcontent_content = _content$1("b1", "<i>x</i>");

// tags/keeper.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("c2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("c1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("c0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $inputonKeeperdiv_content__input_note = /*@__PURE__*/ _closure_get_setup("a3", 7, ($scope) => _text($scope.a, $scope._._.f), ($scope) => $scope._._, "a4", 0);
const $inputonKeeperdiv_content = /*@__PURE__*/ _content$1("a2", "<em> </em>", "D ", $inputonKeeperdiv_content__input_note);
_content_closures_resume($inputonKeeperdiv_content);
