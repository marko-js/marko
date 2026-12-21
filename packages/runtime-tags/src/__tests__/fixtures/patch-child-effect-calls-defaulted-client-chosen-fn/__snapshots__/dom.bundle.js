// tags/label-view.marko
const $fmt2__script = _script_patch(_filled_id("b1 e"), ($scope) => {
	$scope.a.textContent = $scope.e();
	console.log("run", $scope.e());
});
const $fmt2 = /*@__PURE__*/ _const(4, $fmt2__script);
const $input_fmt = ($scope, input_fmt) => $fmt2($scope, input_fmt ?? $fmt);
function $fmt() {
	return "none";
}
_resumed.b0 = $fmt;

// template.marko
const $upper__OR__up__OR__low = /*@__PURE__*/ _or_setup("a4", 8, ($scope) => $input_fmt($scope.a, $scope.f ? $scope.g : $scope.h), 2);
const $upper = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, $upper__OR__up__OR__low));
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$upper($scope, !$scope.f);
}));
const $up = ($scope) => () => "U" + $scope.e;
const $low = ($scope) => () => "l" + $scope.e;
_resumed[_filled_id("a0 e")] = $up;
_resumed[_filled_id("a1 e")] = $low;
