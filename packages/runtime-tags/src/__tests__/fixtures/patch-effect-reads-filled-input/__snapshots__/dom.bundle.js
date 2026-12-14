// template.marko
const $input_label__OR__n = /*@__PURE__*/ _or(7, ($scope) => _text($scope.b, $scope.g + $scope.f), "a2");
const $n = /*@__PURE__*/ _fill_let("a3", 6, $input_label__OR__n);
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
const $input_label__script = _script_patch("a0 f", ($scope) => $scope.c.textContent = "script:" + $scope.f);
