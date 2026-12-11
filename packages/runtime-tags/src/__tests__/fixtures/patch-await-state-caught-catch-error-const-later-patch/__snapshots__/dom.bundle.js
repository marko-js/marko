// template.marko
const $await_content__c = /*@__PURE__*/ _closure_get(13, ($scope) => _text($scope.a, $scope._.e), "a0");
const $await_content__setup = $await_content__c;
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(12, ($scope) => $catch_content__await_promise($scope, $scope._.i), "a1");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content__c = /*@__PURE__*/ _const(4, /* @__PURE__ */ _closure($await_content__c));
const $catch_content__$params = ($scope, err) => $catch_content__c($scope, err?.message + "!");
const $catch_content = _content$1("a5", "<!><!><!>", "b%", $catch_content__setup, $catch_content__$params);
const $p = /*@__PURE__*/ _fill_let("a7", 8, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a8", 9, ($scope) => _attr($scope.b, "disabled", !$scope.j));
const $setup__script = _script("a6", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.j("settled");
	});
});
