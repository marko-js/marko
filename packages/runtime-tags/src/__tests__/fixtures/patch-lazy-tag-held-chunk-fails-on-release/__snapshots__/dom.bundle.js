// badge.marko
var badge_exports = /* @__PURE__ */ __exportAll({});
const $on = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c ? "on" : "off")));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$on($scope, !$scope.c);
}));

// child.marko
const $count = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(7, ($scope) => _text($scope.c, $scope.h)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
