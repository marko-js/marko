// template.marko
const $if_content__value = /*@__PURE__*/ _let_change(4, ($scope) => _text($scope.b, $scope.e));
const $if_content__quantity = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(3, ($scope) => {
	$Counter_content__initial($scope.c, $scope.d);
	$if_content__value($scope, $scope.d, $valueChange2($scope));
}));
const $if_content__setup__script = _script("a4", ($scope) => _on($scope.a, "click", function() {
	$if_content__value($scope, +$scope.e + 1);
}));
const $Counter_content__field = /*@__PURE__*/ _let_change(6, ($scope) => _text($scope.b, $scope.g));
const $Counter_content__count = _let(5, ($scope) => $Counter_content__field($scope, $scope.f, $valueChange($scope)));
const $Counter_content__initial = $Counter_content__count;
const $Counter_content__setup = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$Counter_content__field($scope, +$scope.g + 1);
}));
const $valueChange2 = ($scope) => (_new_quantity) => $if_content__quantity($scope, _new_quantity);
const $valueChange = ($scope) => (_new_count) => $Counter_content__count($scope, _new_count);
_resumed.a1 = $valueChange2;
_resumed.a0 = $valueChange;
