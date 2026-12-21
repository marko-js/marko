// template.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_on__OR__active = /*@__PURE__*/ _or_setup("a2", 6, ($scope) => $dynamicTag($scope, $scope.e ? card_a_default : null, ($_) => ({ label: $scope.f })));
const $active = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, $input_on__OR__active));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$active($scope, !$scope.f);
}));
