// tags/frame.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_footer = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(2, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.g)));
const $if_content__setup = $if_content__input_footer;
const $if = /*@__PURE__*/ _if(2, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(7, ($scope) => $if($scope, $scope.h ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.h);
}));

// template.marko
const $Footer_content__input_note = /*@__PURE__*/ _closure_get_setup("a1", 8, ($scope) => _text($scope.a, $scope._.d), 0, "a5", 0);
const $Footer_content = /*@__PURE__*/ _content$1("a0", "<b> </b>", "D ", $Footer_content__input_note);
_content_closures_resume($Footer_content);
