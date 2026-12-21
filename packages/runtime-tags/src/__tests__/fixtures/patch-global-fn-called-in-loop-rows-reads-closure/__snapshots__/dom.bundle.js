// template.marko
const $for_content__setup = /* @__PURE__ */ _for_closure(0, /* @__PURE__ */ _fill_global("a3", /*@__PURE__*/ _global_or(1, ($scope) => _text($scope.a, $scope._.c($scope.$.brand))), "brand"), 3);
const $if_content__fmt = /*@__PURE__*/ _const(2);
const $if_content__unit = /*@__PURE__*/ _const(1, ($scope) => $if_content__fmt($scope, $fmt($scope)));
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<em> </em>", "D ", $for_content__setup);
const $if_content__setup = ($scope) => {
	$if_content__unit($scope, "km");
	$if_content__for($scope, [[1, 2]]);
};
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
const $fmt = /*@__PURE__*/ _register("a0", ($scope) => (b) => b + $scope.b);
