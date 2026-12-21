// template.marko
const $if_content__input_label = /*@__PURE__*/ _closure_get_setup("b3", 7, ($scope) => _text($scope.a, $scope._._.f), ($scope) => $scope._._, "b5", 0);
const $Child_content__if = /*@__PURE__*/ _if(0, "<span> </span>", "D ", $if_content__input_label);
const $Child_content__open = /*@__PURE__*/ _closure_get_setup("b2", 8, ($scope) => $Child_content__if($scope, $scope._.g ? 0 : 1));
const $open = /*@__PURE__*/ _fill("b4", /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($Child_content__open)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));
