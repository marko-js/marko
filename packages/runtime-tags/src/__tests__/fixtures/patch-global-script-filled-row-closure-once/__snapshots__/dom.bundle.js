// template.marko
const $for_content__input_label__$global_brand = _fill_global("a1", /*@__PURE__*/ _global_or(0, _script_patch(_filled_id("a1 ^e"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.M, $scope.$.brand, $scope._.e);
})), "brand");
const $for_content__input_label = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _for_closure(1, $for_content__input_label__$global_brand, 6));
const $for = /*@__PURE__*/ _for_until_unkeyed(1, 0, 0, $for_content__input_label);
const $count = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, ($scope) => $for($scope, [$scope.f])));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.f + 1);
}));
