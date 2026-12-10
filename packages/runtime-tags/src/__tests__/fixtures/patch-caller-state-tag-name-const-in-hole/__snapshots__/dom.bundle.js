// tags/pick.marko
const $Tag_content__input_title = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._.f), "b1", 0, "b2", 0);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0, /* @__PURE__ */ _content$1("b0", " ", " ", $Tag_content__input_title));
const $Tag = ($scope, Tag) => {
	_text($scope.b, Tag.toUpperCase());
	$dynamicTag($scope, Tag);
};
const $input_n = ($scope, input_n) => $Tag($scope, input_n % 2 ? "b" : "i");

// template.marko
const $n = /*@__PURE__*/ _fill_let("a1", 6, ($scope) => $input_n($scope.b, $scope.g));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
