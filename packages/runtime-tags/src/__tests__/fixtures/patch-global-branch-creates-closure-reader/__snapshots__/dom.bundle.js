// template.marko
const $else_content__setup = /* @__PURE__ */ _if_closure(0, 1, ($scope) => _text($scope.a, "other " + $scope._.b));
const $if_content2__setup = /* @__PURE__ */ _if_closure(0, 0, ($scope) => _text($scope.a, "q" + $scope._.b));
const $if_content__unit = /*@__PURE__*/ _const(1);
const $if_content__if = /*@__PURE__*/ _if(0, "<em> </em>", "D ", $if_content2__setup, "<em> </em>", "D ", $else_content__setup);
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("a2", ($scope) => $if_content__if($scope, $scope.$.brand === "q" ? 0 : 1), "brand");
const $if_content__setup = ($scope) => {
	$if_content__unit($scope, "km");
	$if_content__setup__$global_brand($scope);
};
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
