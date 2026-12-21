// tags/label-view.marko
const $get__script = _script_patch(_filled_id("b0 h"), ($scope) => console.log("run", $scope.h()));
const $get = /*@__PURE__*/ _const(7, ($scope) => {
	_text($scope.a, $scope.h());
	$get__script($scope);
});
const $input_flag__OR__input_a__OR__input_b = /*@__PURE__*/ _or_setup("b1", 6, ($scope) => $get($scope, $scope.d ? $scope.e : $scope.f), 2);
const $input_a = /*@__PURE__*/ _const(4, $input_flag__OR__input_a__OR__input_b);

// template.marko
const $n = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, ($scope) => $input_a($scope.a, $a($scope))));
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.f + 1);
}));
const $a = ($scope) => () => "x" + $scope.f;
const $low = ($scope) => () => "l" + $scope.e;
_resumed.a1 = $a;
_resumed[_filled_id("a0 e")] = $low;
