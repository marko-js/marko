// template.marko
const $catch_content2 = _content$1("a2", "caught");
const $await_content2__v__script = _script_patch("a3 ^g", ($scope) => {
	globalThis.innerRuns = (globalThis.innerRuns || 0) + 1;
	console.log("inner effect", $scope._.g);
});
const $await_content2__v = /*@__PURE__*/ _closure_get(17, ($scope) => {
	_text($scope.a, $scope._.g);
	$await_content2__v__script($scope);
}, "a4");
const $await_content2__setup = $await_content2__v;
const $await_content2__$params = ($scope, y) => _text($scope.b, y);
const $try_content2__v__script = _script_patch("a0 ^g", ($scope) => {
	globalThis.tryRuns = (globalThis.tryRuns || 0) + 1;
	console.log("try effect", $scope._.g);
});
const $try_content2__v = /*@__PURE__*/ _closure_get(17, ($scope) => {
	_text($scope.a, $scope._.g);
	$try_content2__v__script($scope);
}, "a1");
const $try_content2__setup = $try_content2__v;
const $await_content__v__closure = /*@__PURE__*/ _closure($try_content2__v, $await_content2__v);
const $await_content__v = /*@__PURE__*/ _const(6, ($scope) => {
	_text($scope.a, $scope.g);
	$await_content__v__closure($scope);
});
const $await_content__input_label = /*@__PURE__*/ _closure_get(13, ($scope) => $await_content__v($scope, $scope._._.h + "?"), "a5", ($scope) => $scope._._, "a11", 0);
const $await_content__try = /*@__PURE__*/ _try(2, "<u> </u>", "D ", $try_content2__setup, 0, $catch_content2);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__p($scope);
	$await_content2($scope);
	$await_content__try($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content(3, "<b><!>:<!></b>", "D%c%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise(3, $await_content2__$params);
const $await_content__p = /*@__PURE__*/ _closure_get(16, ($scope) => $await_content__await_promise($scope, $scope._._.k), "a6", ($scope) => $scope._._);
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<i><!>:<!></i><!><!><!>", "D%c%l%b%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(15, ($scope) => $catch_content__await_promise($scope, $scope._.j), "a7");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content = _content$1("a9", "<!><!><!>", "b%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a12", 9, /* @__PURE__ */ _closure($catch_content__p));
const $p2 = /*@__PURE__*/ _fill_let("a13", 10, /* @__PURE__ */ _closure($await_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a14", 11, ($scope) => _attr($scope.b, "disabled", !$scope.l));
const $resolve2 = /*@__PURE__*/ _fill_let("a15", 12, ($scope) => _attr($scope.c, "disabled", !$scope.m));
const $setup__script = _script("a10", ($scope) => {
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
