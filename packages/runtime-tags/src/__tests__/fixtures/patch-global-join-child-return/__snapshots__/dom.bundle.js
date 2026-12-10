// tags/child.marko
const $input_v__OR__input_w = /*@__PURE__*/ _or(4, ($scope) => _return($scope, $scope.c + $scope.d + "!"), "b0");
const $input_w = /*@__PURE__*/ _const(3, $input_v__OR__input_w);

// template.marko
const $n = /*@__PURE__*/ _fill_let("a3", 7, ($scope) => $input_w($scope.b, $scope.h));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.h + 1);
}));
const $x__$global_brand__script = _fill_global_script("a1", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.i, $scope.$.brand);
}, "brand");
const $x = _var_resume("a0", /*@__PURE__*/ _const(8, /* @__PURE__ */ _fill_global("a1", ($scope) => {
	_text($scope.d, $scope.i + $scope.$.brand);
	$x__$global_brand__script($scope);
}, [9, 2], "brand")));
