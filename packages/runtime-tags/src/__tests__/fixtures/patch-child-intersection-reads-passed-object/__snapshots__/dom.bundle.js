// tags/panel.marko
const $if_content2__input_a__OR__input_b = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._._.e + ":" + JSON.stringify($scope._._.f)), "b2");
const $if_content2__input_a = /*@__PURE__*/ _closure_get(7, $if_content2__input_a__OR__input_b, "b0", ($scope) => $scope._._, "b6", 0);
const $input_a__closure = /*@__PURE__*/ _closure($if_content2__input_a);
const $input_a = /*@__PURE__*/ _const(4, $input_a__closure);

// template.marko
const $count = /*@__PURE__*/ _fill_let("a1", 6, ($scope) => $input_a($scope.a, $scope.g));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
