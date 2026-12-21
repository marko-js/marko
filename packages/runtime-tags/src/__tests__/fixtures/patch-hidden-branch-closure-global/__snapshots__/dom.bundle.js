// template.marko
const $if_content2__label = /*@__PURE__*/ _closure_get_setup("a2", 5, ($scope) => _text($scope.a, $scope._._.d), ($scope) => $scope._._, "a7", 0);
const $if_content2__setup = ($scope) => {
	$if_content2__label($scope);
	$if_content2__suffix($scope);
};
const $if_content2__suffix = /*@__PURE__*/ _closure_get_setup("a3", 6, ($scope) => _text($scope.b, $scope._._.e), ($scope) => $scope._._, "a8", 0);
const $if_content__if = /*@__PURE__*/ _if(1, "<span><!><!></span>", "D%b%", $if_content2__setup);
const $if_content__open = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(2, ($scope) => $if_content__if($scope, $scope.c ? 0 : 1)));
const $if_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$if_content__open($scope, !$scope.c);
}));
