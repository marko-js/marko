// tags/panel.marko
const $template = "<em> </em>";
const $input_unit__$global_brand = /*@__PURE__*/ _fill_global("b0", /*@__PURE__*/ _global_or(4, ($scope) => _text($scope.a, $scope.$.brand + $scope.d)), "brand");
const $input_unit = /*@__PURE__*/ _const(3, $input_unit__$global_brand);

// template.marko
const $if_content__setup = ($scope) => $input_unit($scope.a, "km");
const $if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
