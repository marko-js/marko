// template.marko
const $await_content__count__$global_brand = _fill_global_script("a0", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.$.brand, $scope._.f);
}, 0, "brand");
const $await_content__count = /*@__PURE__*/ _closure_get(6, $await_content__count__$global_brand, "a1");
const $count = /*@__PURE__*/ _fill_let("a3", 5, /* @__PURE__ */ _closure($await_content__count));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.f + 1);
}));
