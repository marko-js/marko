// template.marko
const $q = /*@__PURE__*/ _fill_draft("a1", 6, ($scope) => _text($scope.a, $scope.g));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.b, "click", function() {
		$q($scope, "clicked");
	});
	_on($scope.c, "click", function() {
		$q($scope, "typed");
	});
});
