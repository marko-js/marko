// tags/card.marko
const $for_content__$params = ($scope, item) => _text($scope.a, item);
const $for = /*@__PURE__*/ _for_of_unkeyed(0, "<li> </li>", "D ", 0, $for_content__$params);
const $items = _fill("b0", /*@__PURE__*/ _let(4, ($scope) => $for($scope, [$scope.e])));

// template.marko
const $c = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(8, ($scope) => _text($scope.b, $scope.i)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$c($scope, +$scope.i + 1);
}));
