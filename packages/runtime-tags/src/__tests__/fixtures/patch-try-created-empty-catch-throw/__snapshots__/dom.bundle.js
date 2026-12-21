// tags/counter.marko
function fail() {
	throw new Error("boom");
}
const $n = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c ? fail() : "ok")));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.c + 1);
}));
