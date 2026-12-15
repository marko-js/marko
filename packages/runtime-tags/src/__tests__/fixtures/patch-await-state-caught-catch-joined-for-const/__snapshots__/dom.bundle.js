// template.marko
const $for_content__input_same__OR__up__script = _script_patch("a0 ^^^h ^d", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("run", $scope._.d + $scope._._._.h);
});
const $for_content__input_same__OR__up = /*@__PURE__*/ _or(2, ($scope) => {
	_text($scope.a, $scope._.d + $scope._._._.h);
	$for_content__input_same__OR__up__script($scope);
}, "a2");
const $for_content__input_same = /*@__PURE__*/ _closure_get(12, $for_content__input_same__OR__up, "a1", ($scope) => $scope._._._, "a14", 0);
const $for_content__setup = ($scope) => {
	$for_content__input_same($scope);
	$for_content__x._($scope);
	$for_content__up._($scope);
};
const $for_content__x = /*@__PURE__*/ _for_closure(0, ($scope) => _text($scope.b, $scope._.c), "a17", 15);
const $for_content__up = /*@__PURE__*/ _for_closure(0, $for_content__input_same__OR__up, "a18", 16);
const $await_content__up = /*@__PURE__*/ _const(3, $for_content__up);
const $await_content__input_label = /*@__PURE__*/ _closure_get(11, ($scope) => $await_content__up($scope, $scope._._.g + "^"), "a7", ($scope) => $scope._._, "a13", 0);
const $await_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<i><!>:<!></i>", "D%c%", $for_content__setup);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__for($scope, [[1]]);
};
const $await_content__$params = /* @__PURE__ */ _const(2, $for_content__x);
const $await_content = /*@__PURE__*/ _await_content(0, "<!><!><!>", "b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(14, ($scope) => $catch_content__await_promise($scope, $scope._.j), "a8");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a6", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a15", 9, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a16", 10, ($scope) => _attr($scope.b, "disabled", !$scope.k));
const $setup__script = _script("a12", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.k("settled");
	});
});
