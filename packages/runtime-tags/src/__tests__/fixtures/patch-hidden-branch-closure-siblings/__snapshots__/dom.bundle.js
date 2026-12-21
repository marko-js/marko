// template.marko
const $if_content4__input_label = /*@__PURE__*/ _closure_get_setup("a3", 7, ($scope) => _text($scope.a, $scope._._.f), ($scope) => $scope._._, "a6", 1);
const $if_content3__if = /*@__PURE__*/ _if(1, "<i> </i>", "D ", $if_content4__input_label);
const $if_content3__open = /*@__PURE__*/ _fill("a8", /*@__PURE__*/ _let(2, ($scope) => $if_content3__if($scope, $scope.c ? 0 : 1)));
const $if_content3__setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$if_content3__open($scope, !$scope.c);
}));
const $if_content2__input_label = /*@__PURE__*/ _closure_get_setup("a1", 7, ($scope) => _text($scope.a, $scope._._.f), ($scope) => $scope._._, "a6", 0);
const $if_content__if = /*@__PURE__*/ _if(1, "<span> </span>", "D ", $if_content2__input_label);
const $if_content__open = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(2, ($scope) => $if_content__if($scope, $scope.c ? 0 : 1)));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$if_content__open($scope, !$scope.c);
}));
