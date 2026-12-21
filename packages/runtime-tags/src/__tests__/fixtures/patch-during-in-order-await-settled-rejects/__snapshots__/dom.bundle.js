// template.marko
const $await_content__$params = ($scope, n) => _text($scope.a, n);
const $catch_content = _content("a2", "<em>caught</em>");
const $await_content = /*@__PURE__*/ _await_content(0, "<i> </i>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("a1", 6, ($scope) => $try_content__await_promise($scope, $scope._._.e), ($scope) => $scope._._, "a5", 0);
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<!><!><!>", "b%", $try_content__setup, 0, $catch_content));
const $open = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
