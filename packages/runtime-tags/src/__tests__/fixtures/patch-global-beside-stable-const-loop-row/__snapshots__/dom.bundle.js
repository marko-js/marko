// template.marko
const $for_content__unit = /*@__PURE__*/ _const(1, /* @__PURE__ */ _fill_global("a2", /*@__PURE__*/ _global_or(2, ($scope) => _text($scope.a, $scope.$.brand + $scope.b)), "brand"));
const $for_content__setup = ($scope) => $for_content__unit($scope, "km");
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<em> </em>", "D ", $for_content__setup);
const $if_content__setup = ($scope) => $if_content__for($scope, [[1, 2]]);
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
