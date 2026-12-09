// tags/fwd.marko
const $globalppWrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $globalppWrap_content__input_content = /*@__PURE__*/ _closure_get(5, ($scope) => $globalppWrap_content__dynamicTag($scope, $scope._.d), "b2", 0, "b4", 0);
const $globalppWrap_content = /*@__PURE__*/ _content$1("b1", "<!><!><!>", "b%", $globalppWrap_content__input_content);
_content_closures_resume($globalppWrap_content);
const $input_content__closure = /*@__PURE__*/ _closure($globalppWrap_content__input_content);
const $input_content = /*@__PURE__*/ _const(3, $input_content__closure);

// template.marko
const $B_content = _content$1("a1", "<em>b</em>");
const $A_content = _content$1("a0", "<em>a</em>");
const $A__OR__B__OR__which = /*@__PURE__*/ _or(5, ($scope) => $input_content($scope.a, $scope.e ? $scope.c : $scope.d), "a4", 2);
const $which = /*@__PURE__*/ _fill_let("a3", 4, $A__OR__B__OR__which);
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$which($scope, !$scope.e);
}));
