// tags/child.marko
const $input_label_length__OR__count = /*@__PURE__*/ _or(12, ($scope) => _text($scope.d, $scope.l + $scope.j), "b2");
const $count = /*@__PURE__*/ _fill_let("b3", 11, ($scope) => {
	_text($scope.b, $scope.l);
	$input_label_length__OR__count($scope);
});
const $setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.l + 1);
}));
