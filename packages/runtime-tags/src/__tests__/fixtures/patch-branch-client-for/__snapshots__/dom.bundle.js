// template.marko
const $for_content__$params = ($scope, item) => _text($scope.a, item);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<p> </p>", "D ", 0, $for_content__$params);
const $if_content__input_items = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__for($scope, [$scope._.e]), "a0");
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__input_items);
const $count = /*@__PURE__*/ _fill_let("a2", 5, ($scope) => $if($scope, $scope.f > 1 ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.f + 1);
}));
