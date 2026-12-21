// tags/fmt-x.marko
const $input_x__OR__fmt = /*@__PURE__*/ _or_setup("b2", 5, /* @__PURE__ */ _fill_global("b1", /*@__PURE__*/ _global_or(6, ($scope) => _text($scope.a, $scope.e($scope.$.brand) + $scope.d)), "brand"));
const $input_x = /*@__PURE__*/ _const(3, $input_x__OR__fmt);
function $fmt(b) {
	return b + "km";
}
_resumed.b0 = $fmt;

// template.marko
const $x = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $input_x($scope.a, $scope.c)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$x($scope, +$scope.c + 1);
}));
