// template.marko
const $if_content__field = /*@__PURE__*/ _let_change(4, ($scope) => _text($scope.b, $scope.e));
const $if_content__quantity = _let(3, ($scope) => {
	_text($scope.c, $scope.d);
	$if_content__field($scope, $scope.d, $valueChange($scope));
});
const $if_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$if_content__field($scope, +$scope.e + 1);
}));
const $valueChange = ($scope) => function(next) {
	$if_content__quantity($scope, Math.min(next, 2));
};
_resumed.a0 = $valueChange;
