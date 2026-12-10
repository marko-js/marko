// template.marko
const $if_content__input_label__$global_brand__OR__$global_unit = _fill_global_script_patch("a0 ^e", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.$.brand, $scope.$.unit, $scope._.e);
}, 0, "brand", "unit");
const $if_content__input_label = /*@__PURE__*/ _if_closure(1, 0, $if_content__input_label__$global_brand__OR__$global_unit, "a1");
const $if = /*@__PURE__*/ _if(1, 0, 0, $if_content__input_label);
const $open = /*@__PURE__*/ _fill_let("a3", 5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
