// template.marko
const $Panel_content__walks = "D l";
const $Panel_content__template = "<em> </em>";
const $if_content__setup = ($scope) => $Panel_content__unit($scope.a, "km");
const $Panel_content__label = /*@__PURE__*/ _const(4, /* @__PURE__ */ _fill_global("a1", ($scope) => _text($scope.a, $scope.$.brand + $scope.e), 5, "brand"));
const $Panel_content__unit = ($scope, unit) => $Panel_content__label($scope, unit + "!");
const $if = /*@__PURE__*/ _if(0, $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("a3", 2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
