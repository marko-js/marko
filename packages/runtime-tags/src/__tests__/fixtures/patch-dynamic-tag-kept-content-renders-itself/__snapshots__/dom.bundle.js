// tags/card.marko
const $if_content__dynamicTag$1 = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag$1($scope, $scope._.e, ($_) => ({ depth: 1 }))));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_flat__OR__Tree__OR__depth = /*@__PURE__*/ _or_setup("a8", 1, ($scope) => $if_content__dynamicTag($scope, $scope._._.e ? "hr" : $scope._._.g, ($_) => ({ depth: $scope._.e - 1 })), 2);
const $if_content__input_flat = /*@__PURE__*/ _closure_get_setup("a2", 9, $if_content__input_flat__OR__Tree__OR__depth, ($scope) => $scope._._, "a6", 0);
const $if_content__setup = ($scope) => {
	$if_content__input_flat($scope);
	$if_content__Tree($scope);
	$if_content__depth._($scope);
};
const $if_content__Tree = /*@__PURE__*/ _closure_get(10, $if_content__input_flat__OR__Tree__OR__depth, ($scope) => $scope._._);
const $if_content__depth = /*@__PURE__*/ _register("a7", /*@__PURE__*/ _if_closure(1, 0, $if_content__input_flat__OR__Tree__OR__depth));
const $Tree_content__input_note = /*@__PURE__*/ _closure_get_setup("a1", 8, ($scope) => _text($scope.a, $scope._.d), 0, "a4", 0);
const $Tree_content__setup = $Tree_content__input_note;
const $Tree_content__if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__setup);
const $Tree_content__depth = /*@__PURE__*/ _const(4, ($scope) => {
	$Tree_content__if($scope, $scope.e ? 0 : 1);
	$if_content__depth($scope);
});
const $Tree_content__$params = ($scope, $params2) => $Tree_content__depth($scope, $params2[0].depth);
const $Tree_content = /*@__PURE__*/ _content$1("a0", "<i> </i><!><!>", "D l%", $Tree_content__setup, $Tree_content__$params);
_content_closures_resume($Tree_content);
