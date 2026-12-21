// template.marko
const $if_content__seen__script = _script("a1", ($scope) => document.querySelector("main").dataset.seen = String($scope.b));
const $if_content__seen = /*@__PURE__*/ _const(1, ($scope) => {
	_text($scope.a, $scope.b);
	$if_content__seen__script($scope);
});
const $if_content__count = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__seen($scope, $scope._.f + 1)));
const $count = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, $if_content__count));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.f + 1);
}));
