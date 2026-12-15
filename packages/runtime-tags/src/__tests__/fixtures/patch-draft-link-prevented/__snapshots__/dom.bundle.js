// template.marko
const $page = /*@__PURE__*/ _draft(6, ($scope) => _text($scope.c, $scope.g), "a1");
const $setup__script = _script("a0", ($scope) => {
	_on($scope.a, "click", function(ev) {
		ev.preventDefault();
		$page($scope, $scope.g + 1);
	});
	_on($scope.b, "click", function() {
		$page($scope, $scope.g + 1);
	});
});
