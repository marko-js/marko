// tags/kid.marko
const $if_content__input_b = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.a, $scope._.g)));
const $if = /*@__PURE__*/ _if(1, "<p> </p>", "D ", $if_content__input_b);
const $on = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(7, ($scope) => $if($scope, $scope.h ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.c, "click", function() {
	$on($scope, !$scope.h);
}));
