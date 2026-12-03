// template.marko
const $page = /*@__PURE__*/ _fill_draft("a1", 7, ($scope) => _text($scope.b, $scope.h));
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
