// template.marko
const $x__OR__fmt = /*@__PURE__*/ _or(4, /* @__PURE__ */ _fill_global("a1", ($scope) => _text($scope.a, $scope.d($scope.$.brand) + $scope.c), 5, "brand"), "a4");
const $x = /*@__PURE__*/ _fill_let("a3", 2, $x__OR__fmt);
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$x($scope, +$scope.c + 1);
}));
function $fmt(b) {
	return b + "km";
}
_resumed.a0 = $fmt;
