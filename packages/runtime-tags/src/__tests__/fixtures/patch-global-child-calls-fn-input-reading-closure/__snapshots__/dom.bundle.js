// tags/fmt-view.marko
const $template = "<em> </em>";
const $input__$global_brand = /*@__PURE__*/ _fill_global("b0", ($scope) => _text($scope.a, $scope.c.fmt($scope.$.brand)), 3, "brand");
const $input = /*@__PURE__*/ _const(2, $input__$global_brand);

// template.marko
const $if_content__unit = /*@__PURE__*/ _const(1, ($scope) => $input($scope.a, { fmt: $fmt($scope) }));
const $if_content__setup = ($scope) => $if_content__unit($scope, "km");
const $if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("a2", 2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
const $fmt = /*@__PURE__*/ _register("a0", ($scope) => function(b) {
	return b + $scope.b;
});
