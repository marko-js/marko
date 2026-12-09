// template.marko
const $await_content2__$params = ($scope, n) => _text($scope.a, n);
const $await_content2 = /*@__PURE__*/ _await_content(1, "<em> </em>", "D ");
const $await_content__await_promise = /*@__PURE__*/ _await_promise(1, $await_content2__$params);
const $await_content__input_inner = /*@__PURE__*/ _closure_get(8, ($scope) => $await_content__await_promise($scope, $scope._._.f), "a0", ($scope) => $scope._._, "a3", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_inner($scope);
	$await_content2($scope);
};
const $await_content__$params = ($scope, a) => _text($scope.a, a);
const $await_content = /*@__PURE__*/ _await_content(0, "<b> </b><!><!>", "D l%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $if_content__input_outer = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__await_promise($scope, $scope._.e), "a1");
const $if_content__setup = ($scope) => {
	$if_content__input_outer._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("a4", 6, ($scope) => $if($scope, $scope.g ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));
