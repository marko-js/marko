// template.marko
const $if_content__draft__script = _script("a1", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("run", $scope.e);
});
const $if_content__draft = /*@__PURE__*/ _fill_let_change("a5", 4, ($scope) => {
	_text($scope.b, $scope.e);
	$if_content__draft__script($scope);
});
const $if_content__input_label__OR__n = /*@__PURE__*/ _or(3, ($scope) => $if_content__draft($scope, $scope._._._.h, $valueChange($scope)), "a4");
const $if_content__input_label = /*@__PURE__*/ _closure_get(12, $if_content__input_label__OR__n, "a3", ($scope) => $scope._._._, "a18", 0);
const $if_content__setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$if_content__draft($scope, $scope.e + "!");
}));
const $if_content__setup = ($scope) => {
	$if_content__input_label($scope);
	$if_content__n($scope);
	$if_content__x._($scope);
	$if_content__setup__script($scope);
};
const $if_content__n = /*@__PURE__*/ _closure_get(14, $if_content__input_label__OR__n, "a6", ($scope) => $scope._._._);
const $if_content__x = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.c, $scope._.c), "a22");
const $await_content__if = /*@__PURE__*/ _if(0, "<i><!>:<!></i>", " D%c%", $if_content__setup);
const $await_content__input_fail = /*@__PURE__*/ _closure_get(11, ($scope) => $await_content__if($scope, $scope._._.g ? 0 : 1), "a11", ($scope) => $scope._._, "a17", 0);
const $await_content__setup = $await_content__input_fail;
const $await_content__$params = /* @__PURE__ */ _const(2, $if_content__x);
const $await_content = /*@__PURE__*/ _await_content(0, "<!><!><!>", "b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(13, ($scope) => $catch_content__await_promise($scope, $scope._.i), "a12");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a10", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a19", 8, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a20", 9, ($scope) => _attr($scope.b, "disabled", !$scope.j));
const $n = /*@__PURE__*/ _fill_let("a21", 10, /* @__PURE__ */ _closure($if_content__n));
const $setup__script = _script("a16", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.j("settled");
	});
});
const $valueChange = ($scope) => function(v) {
	$n($scope._._._, +$scope._._._.k + 1);
};
_resumed.a0 = $valueChange;
