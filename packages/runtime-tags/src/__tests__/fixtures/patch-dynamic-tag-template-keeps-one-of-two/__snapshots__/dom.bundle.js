// tags/both.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__Kept = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(2, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.i)));
const $if_content__setup = $if_content__Kept;
const $if = /*@__PURE__*/ _if(2, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(9, ($scope) => $if($scope, $scope.j ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.j);
}));

// template.marko
const $Kept_content__input_kept = /*@__PURE__*/ _closure_get_setup("a3", 11, ($scope) => _text($scope.a, $scope._.f), 0, "a6", 0);
const $Kept_content = /*@__PURE__*/ _content$1("a2", "<i> </i>", "D ", $Kept_content__input_kept);
_content_closures_resume($Kept_content);
const $Shown_content__input_shown_length = /*@__PURE__*/ _closure_get_setup("a1", 10, ($scope) => _text($scope.a, $scope._.e), 0, "a5", 0);
const $Shown_content = /*@__PURE__*/ _content$1("a0", "<b> </b>", "D ", $Shown_content__input_shown_length);
_content_closures_resume($Shown_content);
