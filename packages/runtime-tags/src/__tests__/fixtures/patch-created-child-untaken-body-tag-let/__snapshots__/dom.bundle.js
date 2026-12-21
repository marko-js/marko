// tags/child.marko
const $input_label_length__OR__count = /*@__PURE__*/ _or_setup("b2", 12, ($scope) => _text($scope.d, $scope.l + $scope.j));
const $count = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(11, ($scope) => {
	_text($scope.b, $scope.l);
	$input_label_length__OR__count($scope);
}));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.l + 1);
}));
