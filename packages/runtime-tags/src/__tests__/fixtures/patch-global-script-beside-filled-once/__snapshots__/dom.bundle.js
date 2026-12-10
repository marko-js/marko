// template.marko
const $if_content__input_label__$global_brand = _fill_global_script_patch("a1 ^e", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("filled", $scope.$.brand, $scope._.e);
}, 0, "brand");
const $if_content__input_label = /*@__PURE__*/ _if_closure(1, 0, $if_content__input_label__$global_brand, "a3");
const $if_content__loud__$global_brand = _fill_global_script("a0", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("plain", $scope.$.brand, $scope.b);
}, 2, "brand");
const $if_content__loud = /*@__PURE__*/ _const(1, $if_content__loud__$global_brand);
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("a2", ($scope) => $if_content__loud($scope, $scope.$.brand + "!"), "brand");
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__setup__$global_brand($scope);
};
const $if = /*@__PURE__*/ _if(1, 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("a5", 5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a4", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
