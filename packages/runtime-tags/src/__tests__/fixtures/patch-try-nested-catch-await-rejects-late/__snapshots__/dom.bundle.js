// template.marko
const $await_content__$params = ($scope, detail) => _text($scope.a, detail);
const $catch_content2__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content2 = _content$1("a3", "<span> </span>", "D ", 0, $catch_content2__$params);
const $await_content = /*@__PURE__*/ _await_content(0, "<b> </b>", "D ");
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__input_detail = /*@__PURE__*/ _closure_get_setup("a1", 5, ($scope) => $catch_content__await_promise($scope, $scope._._.d), ($scope) => $scope._._, "a5", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_detail($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a0", "<!><!><!>", "b%", $catch_content__setup);
