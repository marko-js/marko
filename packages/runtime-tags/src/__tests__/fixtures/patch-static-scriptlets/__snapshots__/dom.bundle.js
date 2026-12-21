// template.marko
const shout = (s) => s.toUpperCase() + "!";
const flag = "cli";
const $if_content__input_title__OR__count = /*@__PURE__*/ _or_setup("a5", 1, ($scope) => _text($scope.a, shout($scope._.g) + " #" + $scope._.i));
const $if_content__count = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(2, 0, $if_content__input_title__OR__count));
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(8, $if_content__count));
const $setup__script = _script("a0", ($scope) => _on($scope.d, "click", function() {
	$count($scope, +$scope.i + 1);
	document.querySelector("main").dataset.flag = flag;
}));
