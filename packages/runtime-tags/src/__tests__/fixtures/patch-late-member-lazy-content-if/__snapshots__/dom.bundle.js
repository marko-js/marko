// template.marko
const $if_content__input_label = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._._.f), "b0", ($scope) => $scope._._, "b4", 0);
const $Child_content__if = /*@__PURE__*/ _if(0, "<span> </span>", "D ", $if_content__input_label);
const $Child_content__open = /*@__PURE__*/ _closure_get(8, ($scope) => $Child_content__if($scope, $scope._.g ? 0 : 1), "b1");
const $open = /*@__PURE__*/ _fill_let("b5", 6, /* @__PURE__ */ _closure($Child_content__open));
const $setup__script = _script("b3", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));
