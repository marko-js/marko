// tags/child.marko
const $shown = _let(6, ($scope) => _text($scope.c, $scope.g));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$shown($scope, $scope.e.fn());
}));

// template.marko
const $fn = ($scope) => () => $scope.d;
_resumed[_filled_id("a0 d")] = $fn;
