// tags/detail.marko
const $input_active__OR__input_name = /*@__PURE__*/ _or_setup("b0", 5, ($scope) => _text($scope.a, $scope.d ? $scope.e + "!" : $scope.e));
const $input_active = /*@__PURE__*/ _const(3, $input_active__OR__input_name);

// template.marko
const $active = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => $input_active($scope.b, $scope.c)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$active($scope, !$scope.c);
}));
