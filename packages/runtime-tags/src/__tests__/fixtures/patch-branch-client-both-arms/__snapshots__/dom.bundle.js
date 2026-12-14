// template.marko
const $else_content__input_title = /*@__PURE__*/ _if_closure(0, 1, ($scope) => _text($scope.a, $scope._.e), "a1");
const $else_content__setup = $else_content__input_title;
const $if_content__input_title = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.e), "a0");
const $if = /*@__PURE__*/ _if(0, "<b> </b>", "D ", $if_content__input_title, "<i> </i>", "D ", $else_content__setup);
const $on = /*@__PURE__*/ _fill_let("a3", 5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$on($scope, !$scope.f);
}));
