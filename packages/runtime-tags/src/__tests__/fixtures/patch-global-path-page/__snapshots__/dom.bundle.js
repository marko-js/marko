// template.marko
const $for_content__setup = /* @__PURE__ */ _fill_global_for("a8", 2, ($scope) => _text($scope.a, $scope.$.a + $scope.$.c), "a", "c");
const $if = /*@__PURE__*/ _if(1, "<b> </b>", "D ", /* @__PURE__ */ _fill_global("a7", ($scope) => _text($scope.a, $scope.$.a + $scope.$.c), "a", "c"));
const $for = /*@__PURE__*/ _for_until_unkeyed(2, "<li> </li>", "D ", $for_content__setup);
const $open = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(8, ($scope) => {
	$if($scope, $scope.i ? 0 : 1);
	$for($scope, [$scope.i ? 1 : 0]);
}));
const $setup__$global_o_x = _fill_global(/*@__PURE__*/ _global_path("a4"), _script_patch("a4", ($scope) => {
	$scope.e.textContent = $scope.$.o.x;
	$scope.e.dataset.runs = String(+($scope.e.dataset.runs || 0) + 1);
}), "o", "x", 0);
const $setup__$global_cspNonce = _fill_global("a3", _script_patch("a3", ($scope) => {
	$scope.f.textContent = $scope.$.cspNonce;
	$scope.f.dataset.runs = String(+($scope.f.dataset.runs || 0) + 1);
}), "cspNonce");
const $setup__$global = _fill_global("a2", _script_patch("a2", ($scope) => {
	$scope.$;
	$scope.g.dataset.runs = String(+($scope.g.dataset.runs || 0) + 1);
}), "");
const $setup__$global_a__OR__$global_c = _fill_global("a1", _script_patch("a1", ($scope) => $scope.d.textContent = $scope.$.a + $scope.$.c), "a", "c");
const $setup__$global_o_x__OR__$global_cspNonce = _fill_global(/*@__PURE__*/ _global_path("a0"), _script_patch("a0", ($scope) => {
	$scope.h.textContent = $scope.$.cspNonce + $scope.$.o.x;
	$scope.h.dataset.runs = String(+($scope.h.dataset.runs || 0) + 1);
}), "o", "x", 0, "cspNonce", 0);
const $setup__script = _script("a5", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.i);
}));
