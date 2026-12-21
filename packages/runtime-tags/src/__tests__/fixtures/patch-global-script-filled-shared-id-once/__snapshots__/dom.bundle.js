// template.marko
const $if_content__input_label__$global_brand__script = _fill_global("a1", _script_patch(_filled_id("a1 ^e"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.$.brand, $scope._.e);
}), "brand");
const $if_content__input_label = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(1, 0, /* @__PURE__ */ _fill_global("a1", /*@__PURE__*/ _global_or(1, ($scope) => {
	_text($scope.a, $scope.$.brand + $scope._.e);
	$if_content__input_label__$global_brand__script($scope);
}), "brand")));
const $if = /*@__PURE__*/ _if(1, "<em> </em>", "D ", $if_content__input_label);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
