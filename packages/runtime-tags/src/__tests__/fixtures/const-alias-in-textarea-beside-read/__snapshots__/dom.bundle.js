// template.marko
const $title = /*@__PURE__*/ _const(4, ($scope) => {
	_text($scope.b, $scope.e);
	$draft($scope, $scope.e);
});
const $id = /*@__PURE__*/ _let(3, ($scope) => $title($scope, "Post " + $scope.d));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$id($scope, +$scope.d + 1);
}));
const $draft = ($scope) => _attr_input_value_default($scope, "c", $scope.e);
