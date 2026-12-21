// tags/child.marko
const $held = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(8));
const $shown = _let(9, ($scope) => _text($scope.d, $scope.j));
const $setup__script = _script("b0", ($scope) => {
	_on($scope.a, "click", function() {
		$held($scope, $scope.g);
	});
	_on($scope.c, "click", function() {
		$shown($scope, $scope.i.read());
	});
});

// template.marko
const $actions = ($scope) => () => $scope.d;
_resumed.a0 = $actions;
