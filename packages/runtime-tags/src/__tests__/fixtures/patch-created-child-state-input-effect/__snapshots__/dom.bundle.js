// tags/child.marko
const $input_x__OR__n__script = _script_patch(_filled_id("b1 e"), ($scope) => console.log("child", $scope.e, $scope.f));
const $input_x__OR__n = /*@__PURE__*/ _or_setup("b3", 6, $input_x__OR__n__script);
const $n = /*@__PURE__*/ _fill("b2", /*@__PURE__*/ _let(5, ($scope) => {
	_text($scope.b, $scope.f);
	$input_x__OR__n($scope);
}));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.f + 1);
}));
