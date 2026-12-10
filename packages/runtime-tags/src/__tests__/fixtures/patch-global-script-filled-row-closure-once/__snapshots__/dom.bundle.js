// template.marko
const $for_content__input_label__$global_brand = _fill_global_script_patch("a0 ^e", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.M, $scope.$.brand, $scope._.e);
}, 0, "brand");
const $for_content__input_label = /*@__PURE__*/ _for_closure(1, $for_content__input_label__$global_brand, "a1", 6);
const $for = /*@__PURE__*/ _for_until_unkeyed(1, 0, 0, $for_content__input_label);
const $count = /*@__PURE__*/ _fill_let("a3", 5, ($scope) => $for($scope, [$scope.f]));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.f + 1);
}));
