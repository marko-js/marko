// template.marko
const $page = /*@__PURE__*/ _draft(7, ($scope) => _text($scope.b, $scope.h), "a1");
const $setup__script = _script("a0", ($scope) => {
	_on($scope.a, "click", function() {
		$page($scope, $scope.h + 1);
	});
	_on($scope.c, "click", function() {
		$page($scope, 100);
	});
	_on($scope.d, "click", function() {
		$page($scope, 50);
	});
});
