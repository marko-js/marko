// template.marko
const $if_content__count__script = _script("a1", ($scope) => document.querySelector("main").dataset.count = String($scope._.h));
const $if_content__count = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(1, 0, $if_content__count__script));
const $count = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(7, $if_content__count));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$count($scope, +$scope.h + 1);
}));
