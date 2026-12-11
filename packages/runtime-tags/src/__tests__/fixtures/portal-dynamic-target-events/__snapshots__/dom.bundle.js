// template.marko
const $target__OR__hits__script = _script("a1", ($scope) => _portal_with($scope, $scope.c, (el) => _portal_on($scope, 0, el, "click", function() {
	$hits($scope, +$scope.d + 1);
})));
const $target__OR__hits = /*@__PURE__*/ _or(4, $target__OR__hits__script);
const $target = /*@__PURE__*/ _let(2, $target__OR__hits);
const $hits = /*@__PURE__*/ _let(3, ($scope) => {
	_text($scope.b, $scope.d);
	$target__OR__hits($scope);
});
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$target($scope, $scope.c === "#a" ? "#b" : "#a");
}));
