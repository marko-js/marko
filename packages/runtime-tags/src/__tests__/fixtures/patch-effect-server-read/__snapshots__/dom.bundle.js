// template.marko
const $input_label__OR__count__script = _script_patch("a1 e", ($scope) => $scope.a.textContent = `${$scope.e}:${$scope.f}`);
const $input_label__OR__count = /*@__PURE__*/ _or(6, $input_label__OR__count__script, "a2");
const $count = /*@__PURE__*/ _fill_let("a3", 5, $input_label__OR__count);
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.f + 1);
}));
