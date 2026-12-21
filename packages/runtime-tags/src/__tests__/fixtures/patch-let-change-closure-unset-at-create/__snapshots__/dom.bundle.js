// template.marko
const $if_content__count = /*@__PURE__*/ _fill_let_change("a5", 2, ($scope) => _text($scope.b, $scope.c));
const $if_content__handler = /*@__PURE__*/ _register("a6", /*@__PURE__*/ _if_closure(2, 0, ($scope) => $if_content__count($scope, 0, $scope._.i)));
const $if_content__setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$if_content__count($scope, +$scope.c + 1);
}));
const $handler2 = /*@__PURE__*/ _const(8, $if_content__handler);
const $on = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(6, ($scope) => $handler2($scope, $scope.g ? $handler($scope) : void 0)));
const $lastA = _let(7, ($scope) => _text($scope.b, $scope.h));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$on($scope, true);
}));
const $handler = ($scope) => (n) => {
	$lastA($scope, n);
};
_resumed.a0 = $handler;
