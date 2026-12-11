// template.marko
const $await_content2__input_label = /*@__PURE__*/ _closure_get(13, ($scope) => _text($scope.a, $scope._._._.h), "a0", ($scope) => $scope._._._, "a9", 1);
const $await_content2__setup = $await_content2__input_label;
const $await_content2__$params = ($scope, y) => _text($scope.b, y);
const $await_content__input_label = /*@__PURE__*/ _closure_get(13, ($scope) => _text($scope.a, $scope._._.h), "a1", ($scope) => $scope._._, "a9", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__p($scope);
	$await_content2($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content(2, "<b><!>:<!></b>", "D%c%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise(2, $await_content2__$params);
const $await_content__p = /*@__PURE__*/ _closure_get(16, ($scope) => $await_content__await_promise($scope, $scope._._.k), "a2", ($scope) => $scope._._);
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<i><!>:<!></i><!><!>", "D%c%l%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(15, ($scope) => $catch_content__await_promise($scope, $scope._.j), "a3");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a7", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a10", 9, /* @__PURE__ */ _closure($catch_content__p));
const $p2 = /*@__PURE__*/ _fill_let("a11", 10, /* @__PURE__ */ _closure($await_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a12", 11, ($scope) => _attr($scope.b, "disabled", !$scope.l));
const $resolve2 = /*@__PURE__*/ _fill_let("a13", 12, ($scope) => _attr($scope.c, "disabled", !$scope.m));
const $setup__script = _script("a8", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
		$p2($scope, new Promise((r) => {
			$resolve2($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.l("settled");
	});
	_on($scope.c, "click", function() {
		$scope.m("inner");
	});
});
