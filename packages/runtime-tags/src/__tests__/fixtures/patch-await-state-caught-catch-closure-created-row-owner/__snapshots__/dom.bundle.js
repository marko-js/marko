// template.marko
const $await_content__item_label = /*@__PURE__*/ _closure_get(10, ($scope) => _text($scope.a, $scope._._.d), "a0", ($scope) => $scope._._, "a4", 0);
const $await_content__setup = $await_content__item_label;
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(9, ($scope) => $catch_content__await_promise($scope, $scope._._.h), "a1", ($scope) => $scope._._);
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a3", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a9", 7, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a10", 8, ($scope) => _attr($scope.b, "disabled", !$scope.i));
const $setup__script = _script("a8", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.i("settled");
	});
});
