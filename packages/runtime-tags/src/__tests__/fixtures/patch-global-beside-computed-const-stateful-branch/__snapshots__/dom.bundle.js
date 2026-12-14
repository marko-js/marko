// template.marko
const $if_content__unit = /*@__PURE__*/ _const(1, /* @__PURE__ */ _fill_global("a0", ($scope) => _text($scope.a, $scope.$.brand + $scope.b), 2, "brand"));
const $if_content__setup = ($scope) => $if_content__unit($scope, ["k", "m"].join(""));
const $if = /*@__PURE__*/ _if(0, "<em> </em>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("a2", 2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
