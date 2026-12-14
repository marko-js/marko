// template.marko
const $if_content__n__OR__y = /*@__PURE__*/ _or(2, ($scope) => _text($scope.a, $scope.b + $scope._.g), "a2");
const $if_content__y__script = _script_patch("a0 b", ($scope) => console.log("const", $scope.b));
const $if_content__n = /*@__PURE__*/ _if_closure(1, 0, $if_content__n__OR__y, "a6");
const $n = /*@__PURE__*/ _fill_let("a5", 6, $if_content__n);
const $setup__script = _script("a4", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
