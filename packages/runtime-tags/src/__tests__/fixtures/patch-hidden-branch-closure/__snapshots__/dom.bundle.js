// template.marko
const $if_content2__input_label = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.a, $scope._._.e), "a0", ($scope) => $scope._._, "a4", 0);
const $if_content__if = /*@__PURE__*/ _if(1, "<span> </span>", "D ", $if_content2__input_label);
const $if_content__open = /*@__PURE__*/ _fill_let("a2", 2, ($scope) => $if_content__if($scope, $scope.c ? 0 : 1));
const $if_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$if_content__open($scope, !$scope.c);
}));
