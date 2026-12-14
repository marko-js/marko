// tags/fmt-view.marko
const $template = "<em> </em>";
const $input__$global_brand = /*@__PURE__*/ _fill_global("b0", ($scope) => _text($scope.a, $scope.c.fn($scope.$.brand)), 3, "brand");
const $input = /*@__PURE__*/ _const(2, $input__$global_brand);

// template.marko
const $if_content__unit = /*@__PURE__*/ _const(1, ($scope) => $input($scope.a, { fn: $fmt($scope) }));
const $if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), /* @__PURE__ */ _fill_global("a1", ($scope) => $if_content__unit($scope, $scope.$.unit), "unit"));
const $open = /*@__PURE__*/ _fill_let("a3", 2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
const $fmt = /*@__PURE__*/ _register("a0", ($scope) => (b) => b + $scope.b);
