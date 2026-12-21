// template.marko
const $if = /*@__PURE__*/ _if(1, "<p> </p>", "D ", /* @__PURE__ */ _fill_global(/*@__PURE__*/ _global_path("a3"), ($scope) => _text($scope.a, $scope.$.o.x), "o", "x", 0));
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(3, ($scope) => $if($scope, $scope.d ? 0 : 1)));
const $setup__$global_o_x__OR__$global_k = _fill_global(/*@__PURE__*/ _global_path("a0"), _script_patch("a0", ($scope) => $scope.c.textContent = $scope.$.o.x + $scope.$.k), "o", "x", 0, "k", 0);
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.d);
}));
