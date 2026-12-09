// template.marko
const $if_content__input_title = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.e), "a0");
const $if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content__input_title);
const $count = /*@__PURE__*/ _fill_let("a2", 5, ($scope) => $if($scope, $scope.f > 1 ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.f + 1);
}));
