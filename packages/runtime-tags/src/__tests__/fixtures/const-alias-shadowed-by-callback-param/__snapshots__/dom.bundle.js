// template.marko
const sizes = [{
	id: 1,
	label: "Small"
}, {
	id: 2,
	label: "Large"
}];
const $for_content__$params = ($scope, $item) => _text($scope.a, sizes.find((item) => item.id === $item.size)?.label);
const $for = /*@__PURE__*/ _for_of(1, "<p> </p>", "D ", 0, $for_content__$params);
const $items = /*@__PURE__*/ _let(5, ($scope) => $for($scope, [$scope.f, "name"]));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$items($scope, $scope.f.toReversed());
}));
