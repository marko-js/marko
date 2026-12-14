// tags/child.marko
const $if_content__input_a__OR__input_b = /*@__PURE__*/ _or(2, ($scope) => _text($scope.a, $scope._.e + $scope._.f), "b1");
const $if_content__input_a = /*@__PURE__*/ _if_closure(0, 0, $if_content__input_a__OR__input_b, "b3");
const $if_content__setup__script = _script("b0", ($scope) => _on($scope.b, "click", function() {
	console.log($scope._.e);
}));
const $input_a = /*@__PURE__*/ _const(4, $if_content__input_a);

// template.marko
const $a = /*@__PURE__*/ _fill_let("a1", 8, ($scope) => $input_a($scope.c, $scope.i));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$a($scope, $scope.i + "!");
}));
