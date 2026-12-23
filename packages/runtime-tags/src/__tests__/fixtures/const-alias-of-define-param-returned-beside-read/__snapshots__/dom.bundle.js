// template.marko
const $Field_content__value = /*@__PURE__*/ _const(3, ($scope) => {
	_text($scope.a, $scope.d);
	$Field_content__current($scope, $scope.d);
});
const $Field_content__current = ($scope) => _return($scope, $scope.d);
const $count = /*@__PURE__*/ _let(4, ($scope) => $Field_content__value($scope.b, $scope.e));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.e + 1);
}));
const $current = _var_resume("a0", ($scope, current) => _text($scope.d, current));
