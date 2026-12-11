// template.marko
const $await_content__q = /*@__PURE__*/ _fill_let("a2", 5, ($scope) => _text($scope.b, $scope.f));
const $await_content__input_label = /*@__PURE__*/ _closure_get(7, ($scope) => $await_content__q($scope, $scope._._.e), "a1", ($scope) => $scope._._, "a8", 0);
const $await_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$await_content__q($scope, $scope.f + "!");
}));
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__setup__script($scope);
};
const $await_content__$params = ($scope, x) => _text($scope.c, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<button class=inc><!>:<!></button>", " D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(9, ($scope) => $catch_content__await_promise($scope, $scope._.g), "a3");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a7", "<!><!><!>", "b%", $catch_content__setup);
const $p = _fill_let("a9", 6, /* @__PURE__ */ _closure($catch_content__p));
