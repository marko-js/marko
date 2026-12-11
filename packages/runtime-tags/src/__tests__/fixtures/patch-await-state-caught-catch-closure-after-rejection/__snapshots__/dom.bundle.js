// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $if_content2__setup = ($scope) => _text($scope.a, boom("client"));
const $if_content__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content2__setup);
const $if_content__open = _fill_let("a0", 1, ($scope) => $if_content__if($scope, $scope.b ? 0 : 1));
const $await_content__input_label = /*@__PURE__*/ _closure_get(12, ($scope) => _text($scope.a, $scope._._.i), "a6", ($scope) => $scope._._, "a12", 0);
const $await_content__setup__script = _script("a5", ($scope) => globalThis.effectRuns = (globalThis.effectRuns || 0) + 1);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__setup__script($scope);
};
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(14, ($scope) => $catch_content__await_promise($scope, $scope._.k), "a7");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a4", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a13", 10, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a14", 11, ($scope) => _attr($scope.b, "disabled", !$scope.l));
const $setup__script = _script("a11", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.l("settled");
	});
});
