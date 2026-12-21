// template.marko
const $if_content__loud__$global_brand = _fill_global("a1", /*@__PURE__*/ _global_or(1, _script_patch("a1", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.$.brand, $scope.a);
})), "brand");
const $if_content__loud = /*@__PURE__*/ _const(0, $if_content__loud__$global_brand);
const $if = /*@__PURE__*/ _if(1, 0, 0, /* @__PURE__ */ _fill_global("a3", ($scope) => $if_content__loud($scope, $scope.$.brand + "!"), "brand"));
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.c);
}));
