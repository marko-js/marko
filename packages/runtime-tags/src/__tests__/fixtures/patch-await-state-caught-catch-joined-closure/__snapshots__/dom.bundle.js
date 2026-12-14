// template.marko
const $if_content__input_label__OR__input_same__script = _script_patch("a0 ^^^h ^^^i", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("run", $scope._._._.h + $scope._._._.i);
});
const $if_content__input_label__OR__input_same = /*@__PURE__*/ _or(3, ($scope) => {
	_text($scope.b, $scope._._._.h + $scope._._._.i);
	$if_content__input_label__OR__input_same__script($scope);
}, "a4");
const $if_content__input_label = /*@__PURE__*/ _closure_get(13, $if_content__input_label__OR__input_same, "a2", ($scope) => $scope._._._, "a16", 0);
const $if_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$n($scope._._._, +$scope._._._.l + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_label($scope);
	$if_content__input_same($scope);
	$if_content__x._($scope);
	$if_content__setup__script($scope);
};
const $if_content__input_same = /*@__PURE__*/ _closure_get(14, $if_content__input_label__OR__input_same, "a3", ($scope) => $scope._._._, "a17", 0);
const $if_content__x = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.c, $scope._.c), "a21");
const $await_content__if = /*@__PURE__*/ _if(0, "<i><!>:<!></i>", " D%c%", $if_content__setup);
const $await_content__input_fail = /*@__PURE__*/ _closure_get(12, ($scope) => $await_content__if($scope, $scope._._.g ? 0 : 1), "a9", ($scope) => $scope._._, "a15", 0);
const $await_content__setup = $await_content__input_fail;
const $await_content__$params = /* @__PURE__ */ _const(2, $if_content__x);
const $await_content = /*@__PURE__*/ _await_content(0, "<!><!><!>", "b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(15, ($scope) => $catch_content__await_promise($scope, $scope._.j), "a10");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a8", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a18", 9, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a19", 10, ($scope) => _attr($scope.b, "disabled", !$scope.k));
const $n = /*@__PURE__*/ _fill_let("a20", 11);
const $setup__script = _script("a14", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.k("settled");
	});
});
