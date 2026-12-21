// tags/child.marko
const $if_content__k = /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.a, $scope._.i));
const $if_content__setup = ($scope) => {
	$if_content__k._($scope);
	$if_content__label._($scope);
};
const $if_content__label = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.b, $scope._.j)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.k);
}));
const $if = /*@__PURE__*/ _if(1, "<p class=o><!> <!></p>", "D%c%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(10, ($scope) => $if($scope, $scope.k ? 0 : 1)));
