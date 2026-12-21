// template.marko
const $else_content__input_title = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(0, 1, ($scope) => _text($scope.a, $scope._.e)));
const $else_content__setup = $else_content__input_title;
const $if_content__input_title = /*@__PURE__*/ _register("a2", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.e)));
const $if = /*@__PURE__*/ _if(0, "<b> </b>", "D ", $if_content__input_title, "<i> </i>", "D ", $else_content__setup);
const $on = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$on($scope, !$scope.f);
}));
