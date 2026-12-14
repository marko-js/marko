// template.marko
const $else_content__input_w = /*@__PURE__*/ _closure_get(8, ($scope) => _text($scope.a, $scope._._.f), "a1", ($scope) => $scope._._, "a4", 1);
const $else_content__setup = $else_content__input_w;
const $if_content2__input_w = /*@__PURE__*/ _closure_get(8, ($scope) => _text($scope.a, $scope._._.f), "a0", ($scope) => $scope._._, "a4", 0);
const $if_content__if = /*@__PURE__*/ _if(0, "<p>A <!></p>", "Db%", $if_content2__input_w, "<p>B <!></p>", "Db%", $else_content__setup);
const $if_content__x = _let(1, ($scope) => $if_content__if($scope, $scope.b === "a" ? 0 : 1));
const $if_content__input_v = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__x($scope, $scope._.e), "a2");
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_v);
const $on = /*@__PURE__*/ _fill_let("a5", 6, ($scope) => $if($scope, $scope.g ? 0 : 1));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$on($scope, !$scope.g);
}));
