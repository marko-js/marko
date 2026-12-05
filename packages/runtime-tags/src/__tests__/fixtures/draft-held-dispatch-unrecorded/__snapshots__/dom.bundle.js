// template.marko
const $q = /*@__PURE__*/ _fill_draft("a3", 7, ($scope) => _text($scope.a, $scope.h));
const $pattern2 = _action(_let(9, ($scope) => $go($scope, $scope.j[0])), 0, 0, "a0");
const $go__script = _script("a1", ($scope) => _on($scope.c, "click", $scope.k));
const $go = /*@__PURE__*/ _const(10, $go__script);
const $setup__script = _script("a2", ($scope) => {
	_on($scope.b, "click", function() {
		$q($scope, "clicked");
	});
	_on($scope.d, "click", function() {
		$q($scope, "typed");
	});
});
