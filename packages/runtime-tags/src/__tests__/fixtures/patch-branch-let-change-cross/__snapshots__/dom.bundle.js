// template.marko
const $if_content__count = /*@__PURE__*/ _fill_let_change("a4", 2, ($scope) => _text($scope.a, $scope.c));
const $if_content__handler = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(2, 0, ($scope) => $if_content__count($scope, 0, $scope._.i)));
const $if_content__setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$if_content__count($scope, +$scope.c + 1);
}));
const $last = _let(7, ($scope) => _text($scope.b, $scope.h));
const $handler2 = _fill("a2", /*@__PURE__*/ _let(8, $if_content__handler));
const $handler = ($scope) => (next) => {
	$last($scope, next);
};
_resumed.a0 = $handler;
