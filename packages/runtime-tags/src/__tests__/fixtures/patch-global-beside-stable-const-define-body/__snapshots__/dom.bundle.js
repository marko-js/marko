// template.marko
const $Panel_content__walks = "D l";
const $Panel_content__template = "<em> </em>";
const $if_content__setup = ($scope) => $Panel_content__setup($scope.a);
const $Panel_content__unit = /*@__PURE__*/ _const(1, /* @__PURE__ */ _fill_global("a3", /*@__PURE__*/ _global_or(2, ($scope) => _text($scope.a, $scope.$.brand + $scope.b)), "brand"));
const $Panel_content__setup = ($scope) => $Panel_content__unit($scope, "km");
const $if = /*@__PURE__*/ _if(0, $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
