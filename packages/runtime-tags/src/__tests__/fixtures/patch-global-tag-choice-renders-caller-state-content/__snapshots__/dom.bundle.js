// tags/fwd.marko
const $globalppWrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $globalppWrap_content__input_content = /*@__PURE__*/ _closure_get_setup("b1", 6, ($scope) => $globalppWrap_content__dynamicTag($scope, $scope._.d), 0, "b4", 0);
const $globalppWrap_content = /*@__PURE__*/ _content$1("b0", "<!><!><!>", "b%", $globalppWrap_content__input_content);
_content_closures_resume($globalppWrap_content);
const $input_content__closure = /*@__PURE__*/ _closure($globalppWrap_content__input_content);
const $input_content = /*@__PURE__*/ _const(3, $input_content__closure);

// template.marko
const $B_content = _content$1("a2", "<em>b</em>");
const $A_content = _content$1("a1", "<em>a</em>");
const $A__OR__B__OR__which = /*@__PURE__*/ _or_setup("a4", 5, ($scope) => $input_content($scope.a, $scope.e ? $scope.c : $scope.d), 2);
const $which = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(4, $A__OR__B__OR__which));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$which($scope, !$scope.e);
}));
