// template.marko
const $for_content__setup = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$items($scope._, $scope._.c.filter((_, j) => j !== $scope.M));
}));
const $for_content__$params = ($scope, item) => _text($scope.a, item);
const $for = /*@__PURE__*/ _for_of_unkeyed(0, "<li> <button>x</button></li>", "D b ", $for_content__setup, $for_content__$params);
const $items = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => $for($scope, [$scope.c])));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$items($scope, [...$scope.c, "n" + $scope.c.length]);
}));
