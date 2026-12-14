// template.marko
const $hits__script = _script("a1", ($scope) => _portal_on($scope, 0, _portal_resolve($scope.S2), "click", function() {
	$hits($scope, +$scope.i + 1);
}));
const $hits = /*@__PURE__*/ _let(8, ($scope) => {
	_text($scope.a, $scope.i);
	$hits__script($scope);
});
