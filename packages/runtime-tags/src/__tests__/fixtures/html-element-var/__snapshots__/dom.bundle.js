// template.marko
const $lang = /*@__PURE__*/ _let(3, ($scope) => _text($scope.c, $scope.d));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$lang($scope, $scope.a.lang);
}));
