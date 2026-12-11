// template.marko
const $await_content2__input_label = /*@__PURE__*/ _closure_get(10, ($scope) => _text($scope.a, $scope._._._.g), "a0", ($scope) => $scope._._._, "a10", 1);
const $await_content2__setup = ($scope) => {
	$await_content2__input_label($scope);
	$await_content2__x($scope);
};
const $await_content2__x = /*@__PURE__*/ _closure_get(13, ($scope) => _text($scope.c, $scope._.c), "a1");
const $await_content2__$params = ($scope, y) => _text($scope.b, y);
const $await_content2 = /*@__PURE__*/ _await_content(0, "<i><!>:<!>:<!></i>", "D%c%c%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $await_content__q = _fill_let("a3", 3, ($scope) => $await_content__await_promise($scope, $scope.d));
const $await_content__input_label = /*@__PURE__*/ _closure_get(10, ($scope) => $await_content__q($scope, $scope._._.g), "a2", ($scope) => $scope._._, "a10", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content2($scope);
};
const $await_content__$params = /* @__PURE__ */ _const(2, /* @__PURE__ */ _closure($await_content2__x));
const $await_content = /*@__PURE__*/ _await_content(0, "<!><!><!>", "b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(12, ($scope) => $catch_content__await_promise($scope, $scope._.i), "a4");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a8", "<!><!><!>", "b%", $catch_content__setup);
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
