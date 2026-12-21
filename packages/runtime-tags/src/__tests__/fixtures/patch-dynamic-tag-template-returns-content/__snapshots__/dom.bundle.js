// tags/card.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
const $input_content = /*@__PURE__*/ _const(4, $if_content__input_content);

// template.marko
_dynamic_tag_var_resume(0);
const $if_content__Piece = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(2, 0, ($scope) => $input_content($scope.a, $scope._.h)));
const $inputonGivesdiv_content__input_note = /*@__PURE__*/ _closure_get_setup("a2", 8, ($scope) => _text($scope.a, $scope._.g), 0, "a3", 0);
const $inputonGivesdiv_content = /*@__PURE__*/ _content$1("a1", "<b> </b>", "D ", $inputonGivesdiv_content__input_note);
_content_closures_resume($inputonGivesdiv_content);
const $Piece = _var_resume("a0", /*@__PURE__*/ _fill("a0", /*@__PURE__*/ _const(7, $if_content__Piece)));
