// template.marko
const $q = /*@__PURE__*/ _fill_draft("a3", 7, ($scope) => _text($scope.a, $scope.h));
const $go__script = _script("a1", ($scope) => _on($scope.c, "click", $scope.j));
const $go = _action(_let(9, $go__script), 9, 0, 0, "a0");
const $setup__script = _script("a2", ($scope) => {
	_on($scope.b, "click", function() {
		$q($scope, "clicked");
	});
	_on($scope.d, "click", function() {
		$q($scope, "typed");
	});
});
