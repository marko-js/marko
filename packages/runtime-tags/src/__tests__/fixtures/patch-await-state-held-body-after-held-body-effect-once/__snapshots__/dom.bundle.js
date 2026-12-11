// template.marko
const $await_content2__input_label__script = _script_patch("a4 ^^i", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope._._.i);
});
const $await_content2__input_label = /*@__PURE__*/ _closure_get(15, ($scope) => {
	_text($scope.a, $scope._._.i);
	$await_content2__input_label__script($scope);
}, "a5", ($scope) => $scope._._, "a10", 1);
const $await_content2__setup = $await_content2__input_label;
const $await_content2__$params = ($scope, y) => _text($scope.b, y);
const $await_content2 = /*@__PURE__*/ _await_content(0, "<b><!>:<!></b>", "D%c%", $await_content2__setup);
const $catch_content2__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $catch_content2__pb = /*@__PURE__*/ _closure_get(19, ($scope) => $catch_content2__await_promise($scope, $scope._.m), "a6");
const $catch_content2__setup = ($scope) => {
	$catch_content2__pb($scope);
	$await_content2($scope);
};
const $catch_content2 = _content$1("a8", "<!><!><!>", "b%", $catch_content2__setup);
const $await_content__input_label = /*@__PURE__*/ _closure_get(15, ($scope) => _text($scope.a, $scope._._.i), "a0", ($scope) => $scope._._, "a10", 0);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<i><!>:<!></i>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__pa = /*@__PURE__*/ _closure_get(18, ($scope) => $catch_content__await_promise($scope, $scope._.l), "a1");
const $catch_content__setup = ($scope) => {
	$catch_content__pa($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a3", "<!><!><!>", "b%", $catch_content__setup);
const $pa = /*@__PURE__*/ _fill_let("a11", 11, /* @__PURE__ */ _closure($catch_content__pa));
const $pb = /*@__PURE__*/ _fill_let("a12", 12, /* @__PURE__ */ _closure($catch_content2__pb));
const $resolveA = /*@__PURE__*/ _fill_let("a13", 13, ($scope) => _attr($scope.b, "disabled", !$scope.n));
const $resolveB = /*@__PURE__*/ _fill_let("a14", 14, ($scope) => _attr($scope.c, "disabled", !$scope.o));
const $setup__script = _script("a9", ($scope) => {
	_on($scope.a, "click", function() {
		$pa($scope, new Promise((r) => {
			$resolveA($scope, r);
		}));
		$pb($scope, new Promise((r) => {
			$resolveB($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.n("a");
	});
	_on($scope.c, "click", function() {
		$scope.o("b");
	});
});
