// template.marko
const $await_content__count__$global_brand = _fill_global("a1", /*@__PURE__*/ _global_or(0, _script_patch("a1", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.$.brand, $scope._.f);
})), "brand");
const $await_content__count = /*@__PURE__*/ _closure_get_setup("a2", 6, $await_content__count__$global_brand);
const $count = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($await_content__count)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.f + 1);
}));
