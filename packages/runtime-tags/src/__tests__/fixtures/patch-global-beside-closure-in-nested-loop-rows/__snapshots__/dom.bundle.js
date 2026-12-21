// template.marko
const $for_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<em> </em>", "D ", /* @__PURE__ */ _closure_get(2, /* @__PURE__ */ _fill_global("a2", /*@__PURE__*/ _global_or(1, ($scope) => _text($scope.a, $scope.$.brand + $scope._._.b)), "brand"), ($scope) => $scope._._));
const $for_content__setup = ($scope) => $for_content__for($scope, [[1]]);
const $if_content__unit = /*@__PURE__*/ _const(1);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<!><!><!>", "b%", $for_content__setup);
const $if_content__setup = ($scope) => {
	$if_content__unit($scope, "km");
	$if_content__for($scope, [[1, 2]]);
};
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
