// template.marko
const $input_label__OR__x = /*@__PURE__*/ _or(8, ($scope) => _text($scope.b, $scope.h + $scope.e), "a2");
const $x = /*@__PURE__*/ _const(7, $input_label__OR__x);
const $n = /*@__PURE__*/ _fill_let("a3", 5, /* @__PURE__ */ _fill_global("a0", ($scope) => $x($scope, $scope.$.brand + $scope.f), 6, "brand"));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.f + 1);
}));
