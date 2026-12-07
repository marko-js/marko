// tags/child.marko
const $Leaf_content__q = ($scope, q) => _text($scope.a, q);
const $Inner_content__input_x = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.a, $scope._._.d), ($scope) => $scope._._, "b2");
const $Inner_content__k = /*@__PURE__*/ _closure_get(6, ($scope) => _text($scope.b, $scope._.d), 0, "b3");
const $Inner_content__v = /*@__PURE__*/ _closure_get(7, ($scope) => $Leaf_content__q($scope.c, $scope._.f), 0, "b4");
const $Outer_content__v = /*@__PURE__*/ _const(5, /* @__PURE__ */ _closure($Inner_content__v));
const $Outer_content__input_x__OR__k = /*@__PURE__*/ _or(4, ($scope) => $Outer_content__v($scope, $scope._.d + $scope.d));
const $Outer_content__input_x = /*@__PURE__*/ _closure_get(5, $Outer_content__input_x__OR__k, 0, "b6");
const $Outer_content__k__closure = /*@__PURE__*/ _closure($Inner_content__k);
const $Outer_content__k = /*@__PURE__*/ _const(3, ($scope) => {
	$Outer_content__input_x__OR__k($scope);
	$Outer_content__k__closure($scope);
});
const $input_k = ($scope, input_k) => $Outer_content__k($scope.a, input_k);
const $input_x__closure = /*@__PURE__*/ _closure($Outer_content__input_x, $Inner_content__input_x);
const $input_x = /*@__PURE__*/ _const(3, $input_x__closure);

// template.marko
const $x = /*@__PURE__*/ _let(2, ($scope) => {
	$input_x($scope.a, $scope.c);
	$input_k($scope.a, $scope.c);
});
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$x($scope, +$scope.c + 1);
}));
