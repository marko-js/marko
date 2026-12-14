// template.marko
const $cls = /*@__PURE__*/ _let(2, ($scope) => _portal_class($scope, 0, document.body, $scope.c));
const $sty = /*@__PURE__*/ _let(3, ($scope) => _portal_style($scope, 1, document.body, $scope.d));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$cls($scope, "other");
	$sty($scope, "background: blue");
}));
