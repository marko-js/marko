// template.marko
const $input_label__OR__count__script = _script_patch(_filled_id("a1 e"), ($scope) => $scope.a.textContent = `${$scope.e}:${$scope.f}`);
const $input_label__OR__count = /*@__PURE__*/ _or_setup("a3", 6, $input_label__OR__count__script);
const $count = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, $input_label__OR__count));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.f + 1);
}));
