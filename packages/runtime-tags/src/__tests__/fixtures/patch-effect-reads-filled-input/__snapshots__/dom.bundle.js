// template.marko
const $input_label__OR__n = /*@__PURE__*/ _or_setup("a3", 7, ($scope) => _text($scope.b, $scope.g + $scope.f));
const $n = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(6, $input_label__OR__n));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
const $input_label__script = _script_patch(_filled_id("a0 f"), ($scope) => $scope.c.textContent = "script:" + $scope.f);
