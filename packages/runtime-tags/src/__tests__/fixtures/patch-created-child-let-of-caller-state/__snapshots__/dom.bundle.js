// tags/kid.marko
const $k = /*@__PURE__*/ _fill("c1", /*@__PURE__*/ _let(8, ($scope) => _text($scope.a, $scope.i)));
const $doubled = ($scope, doubled) => _text($scope.b, doubled);
const $input_v = ($scope, input_v) => {
	$k($scope, input_v.toFixed(1));
	$doubled($scope, input_v.toFixed(2));
};
const $setup__script$1 = _script("c0", ($scope) => _on($scope.d, "click", function() {
	$k($scope, $scope.i + "!");
}));

// tags/holder.marko
const $n = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(6, ($scope) => $input_v($scope.a, $scope.g)));
const $setup__script = _script("b0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.g + 1);
}));
