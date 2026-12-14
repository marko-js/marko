// template.marko
const $if_content__fmt = /*@__PURE__*/ _const(2, /* @__PURE__ */ _fill_global("a2", ($scope) => _text($scope.a, $scope.c($scope.$.brand)), 3, "brand"));
const $if_content__unit = /*@__PURE__*/ _const(1, ($scope) => $if_content__fmt($scope, $fmt($scope)));
const $if = /*@__PURE__*/ _if(0, "<em> </em>", "D ", /* @__PURE__ */ _fill_global("a1", ($scope) => $if_content__unit($scope, $scope.$.unit), "unit"));
const $open = /*@__PURE__*/ _fill_let("a4", 2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a3", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
const $fmt = /*@__PURE__*/ _register("a0", ($scope) => (b) => b + $scope.b);
