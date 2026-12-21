// template.marko
const $Row_content__walks = "D l";
const $Row_content__template = "<em> </em>";
const $for_content__setup = ($scope) => $Row_content__unit($scope.a, "km");
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, $Row_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Row_content__walks), $for_content__setup);
const $if_content__setup = ($scope) => $if_content__for($scope, [[1, 2]]);
const $Row_content__unit = /*@__PURE__*/ _const(3, /* @__PURE__ */ _fill_global("a3", /*@__PURE__*/ _global_or(4, ($scope) => _text($scope.a, $scope.$.brand + $scope.d)), "brand"));
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
