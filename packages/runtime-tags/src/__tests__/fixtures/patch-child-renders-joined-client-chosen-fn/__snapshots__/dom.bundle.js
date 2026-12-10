// tags/label-view.marko
const $get__script = _script_patch("b0 h", ($scope) => console.log("run", $scope.h()));
const $get = /*@__PURE__*/ _const(7, ($scope) => {
	_text($scope.a, $scope.h());
	$get__script($scope);
});
const $input_flag__OR__input_a__OR__input_b = /*@__PURE__*/ _or(6, ($scope) => $get($scope, $scope.d ? $scope.e : $scope.f), "b1", 2);
const $input_a = /*@__PURE__*/ _const(4, $input_flag__OR__input_a__OR__input_b);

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
