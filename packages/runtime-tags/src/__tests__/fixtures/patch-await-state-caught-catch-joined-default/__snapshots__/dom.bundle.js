// template.marko
const $await_content__draft__script = _script("a0", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("run", $scope.h);
});
const $await_content__draft = /*@__PURE__*/ _fill_let("a5", 7, ($scope) => {
	_text($scope.b, $scope.h);
	$await_content__draft__script($scope);
});
const $await_content__input_label__OR__input_same = /*@__PURE__*/ _or(3, ($scope) => $await_content__draft($scope, $scope._._.g + $scope._._.h + "^"), "a4");
const $await_content__input_label = /*@__PURE__*/ _closure_get(11, $await_content__input_label__OR__input_same, "a2", ($scope) => $scope._._, "a12", 0);
const $await_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$await_content__draft($scope, $scope.h + "!");
}));
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__input_same($scope);
	$await_content__setup__script($scope);
};
const $await_content__input_same = /*@__PURE__*/ _closure_get(12, $await_content__input_label__OR__input_same, "a3", ($scope) => $scope._._, "a13", 0);
const $await_content__$params = ($scope, x) => _text($scope.c, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<i><!>:<!></i>", " D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(14, ($scope) => $catch_content__await_promise($scope, $scope._.j), "a6");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a10", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a14", 9, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a15", 10, ($scope) => _attr($scope.b, "disabled", !$scope.k));
const $setup__script = _script("a11", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.k("settled");
	});
});
