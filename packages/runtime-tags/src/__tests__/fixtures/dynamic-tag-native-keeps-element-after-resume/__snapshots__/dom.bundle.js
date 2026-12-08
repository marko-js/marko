// template.marko
const $inputtag_content = _content("a0", "body");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(1, $inputtag_content);
const $input_tag__OR__count = /*@__PURE__*/ _or(6, ($scope) => $dynamicTag($scope, $scope.e, ($_) => ({ class: `count-${$scope.f}` })));
const $count = /*@__PURE__*/ _let(5, $input_tag__OR__count);
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.f + 1);
}));
