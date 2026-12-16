// template.marko
const $page = /*@__PURE__*/ _fill_draft("a1", 5, ($scope) => _text($scope.b, $scope.f));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$page($scope, $scope.f + 1);
}));
