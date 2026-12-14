// template.marko
const $fn3__script = _script("a3", ($scope) => {
	{
		const el = $scope.a;
		el.textContent += (el.fn === $scope.h ? "same:" : "new:") + $scope.h() + ";";
		el.fn = $scope.h;
	}
});
const $fn3 = /*@__PURE__*/ _const(7, $fn3__script);
const $input_mode__OR__n = /*@__PURE__*/ _or(6, ($scope) => $fn3($scope, $scope.e === "a" ? $fn($scope) : $fn2($scope)), "a4");
const $n = /*@__PURE__*/ _fill_let("a5", 5, $input_mode__OR__n);
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.f + 1);
}));
const $fn2 = ($scope) => () => "b" + $scope.f;
const $fn = ($scope) => () => "a" + $scope.f;
_resumed.a1 = $fn2;
_resumed.a0 = $fn;
