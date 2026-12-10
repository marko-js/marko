// tags/child.marko
const $if_content__input_b = /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.a, $scope._.g), "b0");
const $if = /*@__PURE__*/ _if(1, "<i> </i>", "D ", $if_content__input_b);
const $open = /*@__PURE__*/ _fill_let("b3", 8, ($scope) => $if($scope, $scope.i ? 0 : 1));
const $setup__script$1 = _script("b1", ($scope) => _on($scope.c, "click", function() {
	$open($scope, !$scope.i);
}));
const $input_a__OR__input_b = /*@__PURE__*/ _or(7, ($scope) => _text($scope.a, $scope.f + $scope.g), "b2");
const $input_b = /*@__PURE__*/ _const(6, ($scope) => {
	$input_a__OR__input_b($scope);
	$if_content__input_b($scope);
});

// template.marko
const $if_content__n = /*@__PURE__*/ _if_closure(0, 0, ($scope) => {
	$input_b($scope.a, $scope._.g);
	$input_b($scope.b, $scope._.g);
}, "a4");
const $n = /*@__PURE__*/ _fill_let("a3", 6, $if_content__n);
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.g + 1);
}));
