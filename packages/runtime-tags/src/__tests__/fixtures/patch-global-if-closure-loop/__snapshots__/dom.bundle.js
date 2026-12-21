// template.marko
const $for_content__setup = /* @__PURE__ */ _fill_global("a3", ($scope) => _text($scope.b, $scope.$.brand), "brand");
const $for_content__$params = ($scope, x) => _text($scope.a, x);
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("a2", ($scope) => _text($scope.a, $scope.$.brand), "brand");
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(1, "<i><!><!></i>", "D%b%", $for_content__setup, $for_content__$params);
const $if_content__setup = ($scope) => {
	$if_content__for($scope, [[1, 2]]);
	$if_content__setup__$global_brand($scope);
};
const $if = /*@__PURE__*/ _if(1, "<em> </em><!><!>", "D l%", $if_content__setup);
const $on = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$on($scope, !$scope.c);
}));
