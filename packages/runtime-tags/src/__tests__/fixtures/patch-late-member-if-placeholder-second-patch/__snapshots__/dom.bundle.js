// template.marko
const $placeholder_content = _content("a3", "loading");
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("a2", 8, ($scope) => _text($scope.a, $scope._._._.f), ($scope) => $scope._._._, "a8", 0);
const $await_content = /*@__PURE__*/ _await_content(0, "<span> </span>", "D ", $await_content__input_label);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0);
const $try_content__input_outer = /*@__PURE__*/ _closure_get_setup("a1", 7, ($scope) => $try_content__await_promise($scope, $scope._._.e), ($scope) => $scope._._, "a6", 0);
const $try_content__setup = ($scope) => {
	$try_content__input_outer($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<!><!><!>", "b%", $try_content__setup, $placeholder_content));
const $open = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));
