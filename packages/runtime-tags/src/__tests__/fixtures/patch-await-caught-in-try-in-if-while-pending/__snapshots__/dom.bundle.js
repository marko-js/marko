// template.marko
const $await_content__$params = ($scope, n) => _text($scope.a, n);
const $catch_content = _content$1("a4", "<em>caught</em>");
const $placeholder_content = _content$1("a3", "<b>loading</b>");
const $await_content = /*@__PURE__*/ _await_content(0, "<i> </i>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content2__input_promise = /*@__PURE__*/ _closure_get_setup("a2", 6, ($scope) => $try_content2__await_promise($scope, $scope._._._.e), ($scope) => $scope._._._, "a8", 0);
const $try_content2__setup = ($scope) => {
	$try_content2__input_promise($scope);
	$await_content($scope);
};
const $try_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content));
const $try_content__open = /*@__PURE__*/ _closure_get_setup("a1", 7, ($scope) => $try_content__if($scope, $scope._.f ? 0 : 1));
const $open = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($try_content__open)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
