// template.marko
const $if_content__input_label__$global_brand__script = _fill_global_script_patch("a0 ^e", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.$.brand, $scope._.e);
}, "brand");
const $if_content__input_label = /*@__PURE__*/ _if_closure(1, 0, /* @__PURE__ */ _fill_global("a0", ($scope) => {
	_text($scope.a, $scope.$.brand + $scope._.e);
	$if_content__input_label__$global_brand__script($scope);
}, 1, "brand"), "a1");
const $if = /*@__PURE__*/ _if(1, "<em> </em>", "D ", $if_content__input_label);
const $open = /*@__PURE__*/ _fill_let("a3", 5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
