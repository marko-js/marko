// tags/gate.marko
const $input_p__OR__flag = /*@__PURE__*/ _or_setup("b1", 7, ($scope) => _text($scope.a, $scope.f + $scope.g));
const $input_p = /*@__PURE__*/ _const(5, $input_p__OR__flag);

// template.marko
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $input_p($scope.b, $scope.c)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, $scope.c + "k");
}));
