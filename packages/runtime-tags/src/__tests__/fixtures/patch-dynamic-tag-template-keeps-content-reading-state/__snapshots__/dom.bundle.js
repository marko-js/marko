// tags/keep.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("c2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("c1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script$1 = _script("c0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// tags/card.marko
const $inputonKeepdiv_content__input_note = /*@__PURE__*/ _closure_get_setup("b1", 6, ($scope) => _text($scope.a, $scope._.e), 0, "b3", 0);
const $inputonKeepdiv_content__setup = ($scope) => {
	$inputonKeepdiv_content__input_note($scope);
	$inputonKeepdiv_content__input_count($scope);
};
const $inputonKeepdiv_content__input_count = /*@__PURE__*/ _closure_get_setup("b2", 7, ($scope) => _text($scope.b, $scope._.f), 0, "b4", 0);
const $inputonKeepdiv_content = /*@__PURE__*/ _content$1("b0", "<b><!> <!></b>", "D%c%", $inputonKeepdiv_content__setup);
_content_closures_resume($inputonKeepdiv_content);
const $input_count__closure = /*@__PURE__*/ _closure($inputonKeepdiv_content__input_count);
const $input_count = /*@__PURE__*/ _const(5, $input_count__closure);

// template.marko
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.b, $scope.h);
	$input_count($scope.c, $scope.h);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
