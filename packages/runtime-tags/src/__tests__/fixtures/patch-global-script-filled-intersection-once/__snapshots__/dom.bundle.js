// tags/child.marko
const $input_label__OR__input_count__$global_brand = _fill_global_script_patch("b0 c d", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.$.brand, $scope.c, $scope.d);
}, 5, "brand");
const $input_label__OR__input_count = /*@__PURE__*/ _or(4, $input_label__OR__input_count__$global_brand, "b1");
const $input_count = /*@__PURE__*/ _const(3, $input_label__OR__input_count);

// template.marko
const $count = /*@__PURE__*/ _fill_let("a1", 5, ($scope) => $input_count($scope.b, $scope.f));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.f + 1);
}));
