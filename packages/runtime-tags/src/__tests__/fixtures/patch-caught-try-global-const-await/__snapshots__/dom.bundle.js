// template.marko
const $await_content__filters_label = /*@__PURE__*/ _closure_get_setup("a6", 8, ($scope) => _text($scope.b, $scope._._.f), ($scope) => $scope._._, "a5", 0);
const $await_content__setup = $await_content__filters_label;
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $await_content = /*@__PURE__*/ _await_content(0, "<div><button><!><!></button></div>", "E%b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__input_p = /*@__PURE__*/ _closure_get_setup("a1", 7, ($scope) => $catch_content__await_promise($scope, $scope._.d), 0, "a3", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a0", "<!><!><!>", "b%", $catch_content__setup);
