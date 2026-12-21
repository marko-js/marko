// template.marko
const $if_content2__x = /*@__PURE__*/ _register("a10", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.f)));
const $if_content2__Y = /*@__PURE__*/ _register("a11", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.b, $scope._.g)));
const $placeholder_content = _content$1("a3", "<em>loading</em>");
const $await_content__setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$await_content__flip($scope, false);
}));
const $await_content__Y = /*@__PURE__*/ _const(6, $if_content2__Y);
const $await_content__x__OR__n = /*@__PURE__*/ _or(7, ($scope) => $await_content__Y($scope, $scope.f + $scope.e));
const $await_content__x = /*@__PURE__*/ _const(5, ($scope) => {
	$await_content__x__OR__n($scope);
	$if_content2__x($scope);
});
const $await_content__flip = /*@__PURE__*/ _fill("a8", /*@__PURE__*/ _let(4, ($scope) => {
	$await_content__x($scope, $scope.e ? "X" : "x");
	$await_content__x__OR__n($scope);
}));
