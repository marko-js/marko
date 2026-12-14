// template.marko
const $await_content2__draft__script = _script("a0", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("run", $scope.h);
});
const $await_content2__draft = /*@__PURE__*/ _fill_let("a5", 7, ($scope) => {
	_text($scope.b, $scope.h);
	$await_content2__draft__script($scope);
});
const $await_content2__input_label__OR__input_same = /*@__PURE__*/ _or(4, ($scope) => $await_content2__draft($scope, $scope._._._.g + $scope._._._.h), "a4");
const $await_content2__input_label = /*@__PURE__*/ _closure_get(11, $await_content2__input_label__OR__input_same, "a2", ($scope) => $scope._._._, "a14", 0);
const $await_content2__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$await_content2__draft($scope, $scope.h + "!");
}));
const $await_content2__setup = ($scope) => {
	$await_content2__input_label($scope);
	$await_content2__input_same($scope);
	$await_content2__x($scope);
	$await_content2__setup__script($scope);
};
const $await_content2__input_same = /*@__PURE__*/ _closure_get(12, $await_content2__input_label__OR__input_same, "a3", ($scope) => $scope._._._, "a15", 0);
const $await_content2__x = /*@__PURE__*/ _closure_get(15, ($scope) => _text($scope.c, $scope._.c), "a6");
const $await_content2__$params = ($scope, y) => _text($scope.d, y);
const $await_content2 = /*@__PURE__*/ _await_content(0, "<i><!>:<!><!></i>", " D%c%b%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $await_content__p = /*@__PURE__*/ _closure_get(14, ($scope) => $await_content__await_promise($scope, $scope._._.j), "a7", ($scope) => $scope._._);
const $await_content__setup = ($scope) => {
	$await_content__p($scope);
	$await_content2($scope);
};
const $await_content__$params = /* @__PURE__ */ _const(2, /* @__PURE__ */ _closure($await_content2__x));
const $await_content = /*@__PURE__*/ _await_content(0, "<!><!><!>", "b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(14, ($scope) => $catch_content__await_promise($scope, $scope._.j), "a8");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a12", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a16", 9, /* @__PURE__ */ _closure($catch_content__p, $await_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a17", 10, ($scope) => _attr($scope.b, "disabled", !$scope.k));
const $setup__script = _script("a13", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.k("settled");
	});
});
