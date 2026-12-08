// template.marko
const $inputtag_content__count = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._.f), 0, "a1");
const $inputtag_content = _content("a0", "<b> </b>", "D ", $inputtag_content__count);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(1, $inputtag_content);
const $input_tag__OR__count = /*@__PURE__*/ _or(6, ($scope) => $dynamicTag($scope, $scope.e, ($_) => ({ class: `count-${$scope.f}` })));
const $count__closure = /*@__PURE__*/ _closure($inputtag_content__count);
const $count = /*@__PURE__*/ _let(5, ($scope) => {
	$input_tag__OR__count($scope);
	$count__closure($scope);
});
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.f + 1);
}));
