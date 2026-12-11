// template.marko
const $await_content__q = /*@__PURE__*/ _fill_let("a2", 6, ($scope) => _text($scope.b, $scope.g));
const $await_content__input_label = /*@__PURE__*/ _closure_get(10, ($scope) => $await_content__q($scope, $scope._._.g), "a1", ($scope) => $scope._._, "a10", 0);
const $await_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$await_content__q($scope, $scope.g + "!");
}));
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__err_message($scope);
	$await_content__setup__script($scope);
};
const $await_content__err_message = /*@__PURE__*/ _closure_get(13, ($scope) => _text($scope.d, $scope._.d), "a3");
const $await_content__$params = ($scope, x) => _text($scope.c, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<button class=inc><!>:<!>:<!></button>", " D%c%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(12, ($scope) => $catch_content__await_promise($scope, $scope._.i), "a4");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content__err_message = /*@__PURE__*/ _const(3, /* @__PURE__ */ _closure($await_content__err_message));
const $catch_content = _content$1("a8", "<!><!><!>", "b%", $catch_content__setup, $catch_content__$params);
const $p = /*@__PURE__*/ _fill_let("a11", 8, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a12", 9, ($scope) => _attr($scope.b, "disabled", !$scope.j));
const $setup__script = _script("a9", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.j("settled");
	});
});
