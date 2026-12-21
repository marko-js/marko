// tags/child.marko
const $if_content2__input_v = /*@__PURE__*/ _closure_get_setup("b1", 5, ($scope) => _text($scope.a, $scope._._._.d), ($scope) => $scope._._._, "b5", 0);
const $D_content__if = /*@__PURE__*/ _if(0, "<span> </span>", "D ", $if_content2__input_v);
const $D_content__on = ($scope, on) => $D_content__if($scope, on ? 0 : 1);
const $if_content__input_on = /*@__PURE__*/ _register("b3", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $D_content__on($scope.a, $scope._.e)));
const $input_on = /*@__PURE__*/ _const(4, $if_content__input_on);

// template.marko
const $on = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_on($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$on($scope, !$scope.f);
}));
