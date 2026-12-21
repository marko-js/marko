// template.marko
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<em> </em>", "D ", 0, /* @__PURE__ */ _const(2, /* @__PURE__ */ _fill_global("a2", /*@__PURE__*/ _global_or(3, ($scope) => _text($scope.a, $scope.$.brand + $scope.c)), "brand")));
const $if_content__setup = ($scope) => $if_content__for($scope, [["km", "mi"]]);
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
