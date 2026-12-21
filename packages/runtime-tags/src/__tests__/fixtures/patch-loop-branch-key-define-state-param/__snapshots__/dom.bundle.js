// template.marko
const $if_content__item = /*@__PURE__*/ _register("a6", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.c)));
const $for_content__if = /*@__PURE__*/ _if(0, "<b> </b>", "D ", $if_content__item);
const $for_content__sel = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _for_selector(0, 3, ($scope) => $for_content__if($scope, $scope.M === $scope._.d ? 0 : 1)));
const $Pick_content__tag_input_sel = /*@__PURE__*/ _const(3, $for_content__sel);
const $sel = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, ($scope) => $Pick_content__tag_input_sel($scope.a, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$sel($scope, +$scope.f + 1);
}));
