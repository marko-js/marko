// template.marko
const $for_content2__name__OR__user = /*@__PURE__*/ _or_setup("a7", 3, ($scope) => _text($scope.a, $scope._._.f + $scope.c));
const $for_content2__name = /*@__PURE__*/ _closure_get_setup("a2", 6, $for_content2__name__OR__user, ($scope) => $scope._._, "a6", 0);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<p> </p>", "D ", $for_content2__name, /* @__PURE__ */ _const(2, $for_content2__name__OR__user));
const $if_content__input_labels = /*@__PURE__*/ _closure_get_setup("a1", 5, ($scope) => $if_content__for($scope, [$scope._._.e]), ($scope) => $scope._._, "a5", 0);
const $for_content__if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_labels);
const $for_content__open = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(4, ($scope) => $for_content__if($scope, $scope.e ? 0 : 1)));
const $for_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$for_content__open($scope, !$scope.e);
}));
