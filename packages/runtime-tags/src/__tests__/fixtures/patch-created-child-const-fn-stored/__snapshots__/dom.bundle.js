// tags/card.marko
const $g2__script = _script("b2", ($scope) => {
	{
		$scope.a.textContent = $scope.i();
		const runs = $scope.b;
		runs.textContent = (runs.g === $scope.i ? "same:" : "new:") + $scope.i();
		runs.g = $scope.i;
	}
});
const $g2 = /*@__PURE__*/ _const(8, $g2__script);
const $input_fn__OR__open = /*@__PURE__*/ _or_setup("b4", 7, ($scope) => $g2($scope, $scope.g ? $scope.f : $g));
const $open = /*@__PURE__*/ _fill("b3", /*@__PURE__*/ _let(6, $input_fn__OR__open));
const $setup__script = _script("b1", ($scope) => _on($scope.c, "click", function() {
	$open($scope, !$scope.g);
}));
function $g() {
	return "-";
}
_resumed.b0 = $g;

// template.marko
const $fn = ($scope) => function() {
	return "f:" + $scope._.e;
};
_resumed[_filled_id("a0 ^e")] = $fn;
