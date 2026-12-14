// tags/fwd.marko
const $globalppWrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $globalppWrap_content__input_content = /*@__PURE__*/ _closure_get(6, ($scope) => $globalppWrap_content__dynamicTag($scope, $scope._.d), "b2", 0, "b4", 0);
const $globalppWrap_content = /*@__PURE__*/ _content$1("b1", "<!><!><!>", "b%", $globalppWrap_content__input_content);
_content_closures_resume($globalppWrap_content);

// template.marko
const $n = /*@__PURE__*/ _fill_let("a2", 3, ($scope) => _text($scope.b, $scope.d));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.d + 1);
}));
