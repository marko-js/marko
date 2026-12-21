// template.marko
const $if_content2__input_label = /*@__PURE__*/ _closure_get_setup("a1", 5, ($scope) => _text($scope.a, $scope._._.e), ($scope) => $scope._._, "a4", 0);
const $if_content__if = /*@__PURE__*/ _if(1, "<span> </span>", "D ", $if_content2__input_label);
const $if_content__open = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(2, ($scope) => $if_content__if($scope, $scope.c ? 0 : 1)));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$if_content__open($scope, !$scope.c);
}));
