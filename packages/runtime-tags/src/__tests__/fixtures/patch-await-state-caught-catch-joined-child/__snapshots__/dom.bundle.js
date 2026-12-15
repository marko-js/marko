// tags/joined.marko
const $template = "<i><!>:<!></i>";
const $walks = "D%c%l";
const $input_a__OR__input_b__script = _script_patch("b0 e f", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("run", $scope.e + $scope.f);
});
const $input_a__OR__input_b = /*@__PURE__*/ _or(6, ($scope) => {
	_text($scope.a, $scope.e + $scope.f);
	$input_a__OR__input_b__script($scope);
}, "b1");
const $input_a = /*@__PURE__*/ _const(4, $input_a__OR__input_b);
const $input_b = /*@__PURE__*/ _const(5, $input_a__OR__input_b);
const $input_x = ($scope, input_x) => _text($scope.b, input_x);

// template.marko
const $await_content__input_label = /*@__PURE__*/ _closure_get(11, ($scope) => $input_a($scope.a, $scope._._.g), "a0", ($scope) => $scope._._, "a8", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__input_same($scope);
};
const $await_content__input_same = /*@__PURE__*/ _closure_get(12, ($scope) => $input_b($scope.a, $scope._._.h), "a1", ($scope) => $scope._._, "a9", 0);
const $await_content__$params = ($scope, x) => $input_x($scope.a, x);
const $await_content = /*@__PURE__*/ _await_content(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(14, ($scope) => $catch_content__await_promise($scope, $scope._.j), "a2");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a6", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a10", 9, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a11", 10, ($scope) => _attr($scope.b, "disabled", !$scope.k));
const $setup__script = _script("a7", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.k("settled");
	});
});
