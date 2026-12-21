// template.marko
const $if_content__count = /*@__PURE__*/ _fill_let_change("a9", 2, ($scope) => _text($scope.b, $scope.c));
const $if_content__handler = /*@__PURE__*/ _closure_get_setup("a6", 12, ($scope) => $if_content__count($scope, 0, $scope._._.k), ($scope) => $scope._._);
const $if_content__setup__script = _script("a5", ($scope) => _on($scope.a, "click", function() {
	$if_content__count($scope, +$scope.c + 1);
}));
const $handler3 = /*@__PURE__*/ _const(10, /* @__PURE__ */ _closure($if_content__handler));
const $mode = /*@__PURE__*/ _fill("a7", /*@__PURE__*/ _let(7, ($scope) => $handler3($scope, $scope.h === "a" ? $handler($scope) : $handler2($scope))));
const $lastA = _let(8, ($scope) => _text($scope.b, $scope.i));
const $lastB = _let(9, ($scope) => _text($scope.c, $scope.j));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$mode($scope, "b");
}));
const $handler2 = ($scope) => (n) => {
	$lastB($scope, n);
};
const $handler = ($scope) => (n) => {
	$lastA($scope, n);
};
_resumed.a1 = $handler2;
_resumed.a0 = $handler;
