// template.marko
const $for_content__x = /*@__PURE__*/ _for_closure(0, ($scope) => _text($scope.c, $scope._.c), "a13", 11);
const $for_content__draft__script = _script("a1", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log($scope.f);
});
const $for_content__draft = /*@__PURE__*/ _fill_let("a3", 5, ($scope) => {
	_text($scope.b, $scope.f);
	$for_content__draft__script($scope);
});
const $for_content__setup__$global_label = /*@__PURE__*/ _fill_global_for("a0", 0, ($scope) => $for_content__draft($scope, $scope.$.label), "label");
const $for_content__setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$for_content__draft($scope, $scope.f + "!");
}));
const $for_content__setup = ($scope) => {
	$for_content__x._($scope);
	$for_content__setup__$global_label($scope);
	$for_content__setup__script($scope);
};
const $for_content__$params = ($scope, row) => _attr($scope.a, "data-row", row);
const $await_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<b><!>:<!></b>", " D%c%", $for_content__setup, $for_content__$params);
const $await_content__setup = ($scope) => $await_content__for($scope, [[1, 2]]);
const $await_content__$params = /* @__PURE__ */ _const(2, $for_content__x);
const $await_content = /*@__PURE__*/ _await_content(0, "<!><!><!>", "b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(10, ($scope) => $catch_content__await_promise($scope, $scope._.h), "a8");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a6", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a11", 7, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a12", 8, ($scope) => _attr($scope.b, "disabled", !$scope.i));
const $setup__script = _script("a10", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.i("settled");
	});
});
