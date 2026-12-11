// template.marko
const $await_content__v = /*@__PURE__*/ _closure_get(13, ($scope) => _text($scope.a, $scope._.c), "a0");
const $await_content__setup = $await_content__v;
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $catch_content__v__closure = /*@__PURE__*/ _closure($await_content__v);
const $catch_content__v = /*@__PURE__*/ _const(2, ($scope) => {
	_text($scope.a, $scope.c);
	$catch_content__v__closure($scope);
});
const $catch_content__input_label = /*@__PURE__*/ _closure_get(10, ($scope) => $catch_content__v($scope, $scope._.g + "?"), "a1", 0, "a6", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_label($scope);
	$catch_content__p($scope);
	$await_content($scope);
};
const $await_content = /*@__PURE__*/ _await_content(1, "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(1, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(12, ($scope) => $catch_content__await_promise($scope, $scope._.i), "a2");
const $catch_content = _content$1("a4", "<i> </i><!><!>", "D l%", $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a7", 8, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a8", 9, ($scope) => _attr($scope.b, "disabled", !$scope.j));
const $setup__script = _script("a5", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.j("settled");
	});
});
