// template.marko
const $for_content__v = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.a, $scope._._.d), "a0", ($scope) => $scope._._, "a7", 0);
const $Outer_content__v = ($scope, v) => $Inner_content__tag_input_v($scope.a, v);
const $Inner_content__tag_input_v = /*@__PURE__*/ _const(3, /* @__PURE__ */ _closure($for_content__v));
const $count = /*@__PURE__*/ _fill_let("a6", 5, ($scope) => $Outer_content__v($scope.a, $scope.f));
const $setup__script = _script("a5", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.f + 1);
}));
