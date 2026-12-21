// template.marko
const $if_content__input_label__$global_brand = _fill_global("a1", /*@__PURE__*/ _global_or(0, _script_patch(_filled_id("a1 ^e"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("filled", $scope.$.brand, $scope._.e);
})), "brand");
const $if_content__input_label = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(1, 0, $if_content__input_label__$global_brand));
const $if_content__loud__$global_brand = _fill_global("a2", /*@__PURE__*/ _global_or(2, _script_patch("a2", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("plain", $scope.$.brand, $scope.b);
})), "brand");
const $if_content__loud = /*@__PURE__*/ _const(1, $if_content__loud__$global_brand);
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("a4", ($scope) => $if_content__loud($scope, $scope.$.brand + "!"), "brand");
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__setup__$global_brand($scope);
};
const $if = /*@__PURE__*/ _if(1, 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
