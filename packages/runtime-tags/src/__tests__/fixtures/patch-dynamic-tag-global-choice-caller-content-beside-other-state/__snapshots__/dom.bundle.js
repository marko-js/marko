// tags/fwd.marko
const $globalppWrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $globalppWrap_content__input_content = /*@__PURE__*/ _closure_get_setup("b1", 6, ($scope) => $globalppWrap_content__dynamicTag($scope, $scope._.d), 0, "b4", 0);
const $globalppWrap_content = /*@__PURE__*/ _content$1("b0", "<!><!><!>", "b%", $globalppWrap_content__input_content);
_content_closures_resume($globalppWrap_content);

// template.marko
const $n = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(3, ($scope) => _text($scope.b, $scope.d)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.d + 1);
}));
