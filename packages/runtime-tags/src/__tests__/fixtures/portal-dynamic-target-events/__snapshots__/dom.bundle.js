// template.marko
const $target = /*@__PURE__*/ _let(3, ($scope) => _portal_with($scope, $scope.d, (el) => {
	if (_portal_resolve($scope.S1) !== el) {
		$scope.S1 = el;
		_portal_on_move($scope, 0, el);
	}
}));
const $hits__script = _script("a1", ($scope) => _portal_on($scope, 0, _portal_resolve($scope.S1), "click", function() {
	$hits($scope, +$scope.e + 1);
}));
const $hits = /*@__PURE__*/ _let(4, ($scope) => {
	_text($scope.b, $scope.e);
	$hits__script($scope);
});
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$target($scope, $scope.d === "#a" ? "#b" : "#a");
}));
