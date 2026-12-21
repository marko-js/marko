// template.marko
const $await_content__input_id = /*@__PURE__*/ _closure_get_setup("a4", 6, ($scope) => _text($scope.a, $scope._._._.e), ($scope) => $scope._._._, "a5", 1);
const $await_content__setup = $await_content__input_id;
const $await_content__$params = ($scope, v) => _text($scope.b, v);
const $await_content = /*@__PURE__*/ _await_content(0, "<p><!>:<!></p>", "D%c%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__input_value = /*@__PURE__*/ _closure_get_setup("a3", 7, ($scope) => $try_content__await_promise($scope, $scope._._.f), ($scope) => $scope._._, "a7", 0);
const $try_content__setup = ($scope) => {
	$try_content__input_value($scope);
	$await_content($scope);
};
const $placeholder_content__input_id = /*@__PURE__*/ _closure_get_setup("a2", 6, ($scope) => _text($scope.a, $scope._._.e), ($scope) => $scope._._, "a5", 0);
const $placeholder_content = _content$1("a1", "loading <!>", "b%", $placeholder_content__input_id);
const $wrap_content = _content$1("a0", "<!><!><!>", "b%", /* @__PURE__ */ _try_resume("a6", 0, "<!><!><!>", "b%", $try_content__setup, $placeholder_content));
