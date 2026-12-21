// layout.marko
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => _text($scope.b, $scope.g ? "close" : "open")));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));

// template.marko
const $setup__$global = _fill_global("d0", _script_patch("d0", ($scope) => $scope.$.log?.("router")), "");

// page-a.marko
const $count = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.c + 1);
}));

// page-b.marko
const $count = /*@__PURE__*/ _fill("c2", /*@__PURE__*/ _let(7, ($scope) => _text($scope.d, $scope.h)));
const $setup__script = _script("c0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
