// template.marko
const $if_content__x = _let(1, ($scope) => _text($scope.a, $scope.b));
const $if_content__input_v = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__x($scope, $scope._.e), "a0");
const $if = /*@__PURE__*/ _if(1, "<p> </p>", "D ", $if_content__input_v);
const $on = /*@__PURE__*/ _fill_let("a2", 5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$on($scope, !$scope.f);
}));
