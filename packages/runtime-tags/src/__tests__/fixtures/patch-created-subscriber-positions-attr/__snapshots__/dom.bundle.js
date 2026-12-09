// tags/panel.marko
const $if_content3__input_b__OR__input_a = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._._.f + ":" + $scope._._.e), "b6");
const $if_content3__input_a = /*@__PURE__*/ _closure_get(8, $if_content3__input_b__OR__input_a, "b5", ($scope) => $scope._._, "b9", 0);
const $input_a__closure = /*@__PURE__*/ _closure($if_content3__input_a);
const $input_a = /*@__PURE__*/ _const(5, $input_a__closure);

// template.marko
const $count = /*@__PURE__*/ _fill_let("a1", 6, ($scope) => $input_a($scope.a, $scope.g));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
