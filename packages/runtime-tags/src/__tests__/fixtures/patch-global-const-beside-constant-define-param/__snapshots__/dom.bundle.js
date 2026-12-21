// template.marko
const $Panel_content__walks = "D l";
const $Panel_content__template = "<em> </em>";
const $if_content__setup = ($scope) => {
	$Panel_content__setup($scope.a);
	$Panel_content__unit($scope.a, "km");
};
const $Panel_content__unit__OR__name = /*@__PURE__*/ _or(5, ($scope) => _text($scope.a, $scope.e + $scope.d));
const $Panel_content__name = /*@__PURE__*/ _const(4, $Panel_content__unit__OR__name);
const $Panel_content__setup = /* @__PURE__ */ _fill_global("a3", ($scope) => $Panel_content__name($scope, $scope.$.brand), "brand");
const $Panel_content__unit = /*@__PURE__*/ _const(3, $Panel_content__unit__OR__name);
const $if = /*@__PURE__*/ _if(0, $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
