// template.marko
const $row = /*@__PURE__*/ _let(2, ($scope) => $row_values($scope, $scope.c?.values));
const $row_values__OR__key = /*@__PURE__*/ _or(5, ($scope) => _text($scope.a, $scope.d?.[$scope.e] ?? "none"));
const $row_values = /*@__PURE__*/ _const(3, $row_values__OR__key);
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$row($scope, $scope.c ? null : { values: { a: 1 } });
}));
