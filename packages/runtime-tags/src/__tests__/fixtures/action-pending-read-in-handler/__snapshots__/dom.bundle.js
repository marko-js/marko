// template.marko
const $go = _action(/*@__PURE__*/ _let(4, ($scope) => {}), 4, ($scope) => $scope.d, 0, "a1");
const $goFn3 = /*@__PURE__*/ _const(3, ($scope) => $go($scope, $scope.d));
const $calls = /*@__PURE__*/ _let(2, ($scope) => {
	_text($scope.b, $scope.c);
	$goFn3($scope, $goFn2($scope));
});
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	if (!$scope.e.pending) $scope.e();
}));
const $goFn2 = ($scope) => function() {
	$calls($scope, +$scope.c + 1);
};
_resumed.a0 = $goFn2;
