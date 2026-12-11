// template.marko
const $await_content3__x = /*@__PURE__*/ _closure_get(15, ($scope) => _text($scope.b, $scope._.c), "a0");
const $await_content3__$params = ($scope, y) => _text($scope.a, y);
const $await_content2__m = _let(4, ($scope) => _text($scope.a, $scope.e));
const $await_content2__input_label = /*@__PURE__*/ _closure_get(12, ($scope) => $await_content2__m($scope, $scope._._.i), "a9", ($scope) => $scope._._, "a13", 1);
const $await_content2__setup = $await_content2__input_label;
const $await_content2__$params = ($scope, z) => _text($scope.b, z);
const $await_content2 = /*@__PURE__*/ _await_content(0, "<b><!>:<!></b>", "D%c%", $await_content2__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(14, ($scope) => $catch_content__await_promise($scope, $scope._.k), "a10");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content2($scope);
};
const $catch_content = _content$1("a7", "<!><!><!>", "b%", $catch_content__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content3__$params);
const $await_content__q = _fill_let("a2", 3, ($scope) => $await_content__await_promise($scope, $scope.d));
const $await_content__$params = /* @__PURE__ */ _const(2, /* @__PURE__ */ _closure($await_content3__x));
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $if_content__p = /*@__PURE__*/ _if_closure(2, 0, ($scope) => $if_content__await_promise($scope, $scope._.k), "a16");
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = /*@__PURE__*/ _fill_let("a14", 10, ($scope) => {
	$if_content__p($scope);
	$p__closure($scope);
});
const $resolve = /*@__PURE__*/ _fill_let("a15", 11, ($scope) => _attr($scope.b, "disabled", !$scope.l));
const $setup__script = _script("a12", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.l("settled");
	});
});
