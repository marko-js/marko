// template.marko
const $input_label__OR__x = /*@__PURE__*/ _or_setup("a3", 8, ($scope) => _text($scope.b, $scope.h + $scope.e));
const $x = /*@__PURE__*/ _const(7, $input_label__OR__x);
const $n = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, /* @__PURE__ */ _fill_global("a1", /*@__PURE__*/ _global_or(6, ($scope) => $x($scope, $scope.$.brand + $scope.f)), "brand")));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.f + 1);
}));
