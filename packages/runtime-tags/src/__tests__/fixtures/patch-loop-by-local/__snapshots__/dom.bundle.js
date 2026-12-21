// template.marko
const $for_content__$params = ($scope, item) => _text($scope.a, item?.label);
const $for = /*@__PURE__*/ _for_of(0, "<li> </li>", "D ", 0, $for_content__$params);
const $items = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $for($scope, [$scope.c, (item) => item.id])));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$items($scope, [...$scope.c, {
		id: $scope.c.length + 1,
		label: "b"
	}]);
}));
