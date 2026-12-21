// page-a.marko
const $n = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(8, ($scope) => _text($scope.d, $scope.i)));
const $setup__script = _script("b0", ($scope) => _on($scope.c, "click", function() {
	$n($scope, +$scope.i + 1);
}));

// page-b.marko
const $card_content__count = /*@__PURE__*/ _closure_get_setup("c2", 8, ($scope) => _text($scope.b, $scope._._.g), ($scope) => $scope._._);
const $count__closure = /*@__PURE__*/ _closure($card_content__count);
const $count = /*@__PURE__*/ _fill("c4", /*@__PURE__*/ _let(6, ($scope) => {
	_text($scope.c, $scope.g);
	$count__closure($scope);
}));
const $setup__script = _script("c0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
