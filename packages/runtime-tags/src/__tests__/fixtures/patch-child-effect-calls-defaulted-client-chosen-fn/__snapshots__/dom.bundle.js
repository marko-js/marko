// tags/label-view.marko
const $fmt2__script = _script_patch("b1 e", ($scope) => {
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
const $upper__OR__up__OR__low = /*@__PURE__*/ _or(8, ($scope) => $input_fmt($scope.a, $scope.f ? $scope.g : $scope.h), "a3", 2);
const $upper = /*@__PURE__*/ _fill_let("a4", 5, $upper__OR__up__OR__low);
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$upper($scope, !$scope.f);
}));
const $up = ($scope) => () => "U" + $scope.e;
const $low = ($scope) => () => "l" + $scope.e;
_bind_resume("a0 e", $up);
_bind_resume("a1 e", $low);
