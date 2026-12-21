// template.marko
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $await_content = /*@__PURE__*/ _await_content(0, "<em> </em>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__input_p = /*@__PURE__*/ _closure_get_setup("a3", 8, ($scope) => $try_content__await_promise($scope, $scope._._.f), ($scope) => $scope._._, "a7", 0);
const $try_content__setup = ($scope) => {
	$try_content__input_p($scope);
	$await_content($scope);
};
const $catch_content__input_title = /*@__PURE__*/ _closure_get_setup("a2", 7, ($scope) => _text($scope.a, $scope._._.e), ($scope) => $scope._._, "a5", 0);
const $catch_content__setup = $catch_content__input_title;
const $catch_content__$params = ($scope, err) => _text($scope.b, err?.message);
const $catch_content = _content("a1", "<p><!> <!></p>", "D%c%", $catch_content__setup, $catch_content__$params);
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<!><!><!>", "b%", $try_content__setup, 0, $catch_content));
const $show = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$show($scope, !$scope.g);
}));
