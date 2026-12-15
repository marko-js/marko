// template.marko
const $for_content__input_label = /*@__PURE__*/ _closure_get(10, ($scope) => _attr($scope.a, "title", $scope._._._.g), "a2", ($scope) => $scope._._._, "a14", 1);
const $for_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$await_content__draft($scope._, $scope._.d + "!");
}));
const $for_content__setup = ($scope) => {
	$for_content__input_label($scope);
	$for_content__x._($scope);
	$for_content__draft._($scope);
	$for_content__setup__script($scope);
};
const $for_content__x = /*@__PURE__*/ _for_closure(0, ($scope) => _text($scope.c, $scope._.c), "a17", 13);
const $for_content__draft__script = _script("a0", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("run", $scope._.d);
});
const $for_content__draft = /*@__PURE__*/ _for_closure(0, ($scope) => {
	_text($scope.b, $scope._.d);
	$for_content__draft__script($scope);
}, "a18", 14);
const $await_content__draft = /*@__PURE__*/ _fill_let("a8", 3, $for_content__draft);
const $await_content__input_label = /*@__PURE__*/ _closure_get(10, ($scope) => $await_content__draft($scope, $scope._._.g), "a7", ($scope) => $scope._._, "a14", 0);
const $await_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<i><!>:<!></i>", " D%c%", $for_content__setup);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__for($scope, [[1]]);
};
const $await_content__$params = /* @__PURE__ */ _const(2, $for_content__x);
const $await_content = /*@__PURE__*/ _await_content(0, "<!><!><!>", "b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(12, ($scope) => $catch_content__await_promise($scope, $scope._.i), "a9");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a6", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a15", 8, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a16", 9, ($scope) => _attr($scope.b, "disabled", !$scope.j));
const $setup__script = _script("a13", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.j("settled");
	});
});
