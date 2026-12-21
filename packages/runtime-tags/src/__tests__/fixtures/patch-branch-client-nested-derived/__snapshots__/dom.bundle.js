// template.marko
const $if_content2__label = /*@__PURE__*/ _closure_get_setup("a1", 8, ($scope) => _text($scope.a, $scope._._.g), ($scope) => $scope._._, "a4", 0);
const $if_content__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content2__label);
const $if_content__show = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__if($scope, $scope._.h ? 0 : 1)));
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__show);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.f);
}));
