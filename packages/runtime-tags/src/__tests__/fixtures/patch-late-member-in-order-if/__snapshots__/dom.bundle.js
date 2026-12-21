// template.marko
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("a1", 8, ($scope) => _text($scope.a, $scope._._.f), ($scope) => $scope._._, "a5", 0);
const $await_content = /*@__PURE__*/ _await_content(0, "<span> </span>", "D ", $await_content__input_label);
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0);
const $if_content__input_outer = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__await_promise($scope, $scope._.e)));
const $if_content__setup = ($scope) => {
	$if_content__input_outer._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));
