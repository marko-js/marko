// template.marko
const $x__OR__fmt = /*@__PURE__*/ _or_setup("a4", 4, /* @__PURE__ */ _fill_global("a2", /*@__PURE__*/ _global_or(5, ($scope) => _text($scope.a, $scope.d($scope.$.brand) + $scope.c)), "brand"));
const $x = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(2, $x__OR__fmt));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$x($scope, +$scope.c + 1);
}));
function $fmt(b) {
	return b + "km";
}
_resumed.a0 = $fmt;
