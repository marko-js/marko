// tags/child.marko
const $if_content__k = /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.a, $scope._.i));
const $if_content__setup = ($scope) => {
	$if_content__k._($scope);
	$if_content__label._($scope);
};
const $if_content__label = /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.b, $scope._.j), "b0");
const $setup__script = _script("b2", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.k);
}));
const $if = /*@__PURE__*/ _if(1, "<p class=o><!> <!></p>", "D%c%", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("b3", 10, ($scope) => $if($scope, $scope.k ? 0 : 1));
