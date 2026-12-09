// tags/label-view.marko
const $h2__script = _script_patch("b1 i", ($scope) => {
	$scope.a.textContent = $scope.i();
	console.log("run", $scope.i());
});
const $h2 = /*@__PURE__*/ _const(8, $h2__script);
const $input_flag__OR__input_a__OR__input_b = /*@__PURE__*/ _or(6, ($scope) => $h2($scope, ($scope.d ? $scope.e : $scope.f) ?? $h), "b2", 2);
const $input_a = /*@__PURE__*/ _const(4, $input_flag__OR__input_a__OR__input_b);
function $h() {
	return "none";
}
_resumed.b0 = $h;

// template.marko
const $upper__OR__up__OR__low = /*@__PURE__*/ _or(8, ($scope) => $input_a($scope.a, $scope.f ? $scope.g : $scope.h), "a3", 2);
const $upper = /*@__PURE__*/ _fill_let("a4", 5, $upper__OR__up__OR__low);
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$upper($scope, !$scope.f);
}));
const $up = ($scope) => () => "U" + $scope.e;
const $low = ($scope) => () => "l" + $scope.e;
_bind_resume("a0 e", $up);
_bind_resume("a1 e", $low);
