// template.marko
const $if_content__items = /*@__PURE__*/ _if_closure(5, 0, ($scope) => _text($scope.a, JSON.stringify($scope._.q)));
const $names = /*@__PURE__*/ _let(9, ($scope) => {
	$others($scope, (([, ...others]) => others)($scope.j));
	$shown($scope, (([, ...shown]) => shown)($scope.j));
	$first($scope, $scope.j[0]);
	$third($scope, $scope.j[2]);
});
const $others = /*@__PURE__*/ _const(11, ($scope) => {
	$length3($scope, $scope.l.length);
	$others_($scope, $scope.l[0]);
});
const $length3 = /*@__PURE__*/ _const(12, ($scope) => _text($scope.d, $scope.m));
const $others_ = /*@__PURE__*/ _const(13, ($scope) => _text($scope.c, $scope.n));
const $shown = /*@__PURE__*/ _const(15, ($scope) => $items($scope, (({ length, ...items }) => items)($scope.p || {})));
const $items = /*@__PURE__*/ _const(16, $if_content__items);
const $first = /*@__PURE__*/ _const(10, ($scope) => _text($scope.b, $scope.k));
const $third = /*@__PURE__*/ _const(14, ($scope) => _text($scope.e, $scope.o));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$names($scope, $scope.j.slice(1));
}));
