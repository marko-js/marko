// template.marko
const $if_content__fmt = /*@__PURE__*/ _const(1, /* @__PURE__ */ _fill_global("a3", /*@__PURE__*/ _global_or(2, ($scope) => _text($scope.a, $scope.b($scope.$.brand))), "brand"));
const $if_content__setup = ($scope) => $if_content__fmt($scope, $fmt);
const $if = /*@__PURE__*/ _if(0, "<em> </em>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
const $fmt = /*@__PURE__*/ _register("a0", (b) => b + "km");
