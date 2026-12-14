// template.marko
const $count = /*@__PURE__*/ _fill_let_change("a3", 2, ($scope) => _text($scope.b, $scope.c));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.c + 1);
}));
function $valueChange() {}
_resumed.a0 = $valueChange;
