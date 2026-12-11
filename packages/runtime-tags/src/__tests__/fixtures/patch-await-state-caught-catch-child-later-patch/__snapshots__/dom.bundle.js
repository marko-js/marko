// tags/child.marko
const $template = "<!><!><!>";
const $await_content__input_label = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.a, $scope._.e), "b0");
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $setup = $await_content;
const $input_promise = $await_promise;
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const(4, $input_label__closure);

// template.marko
const $catch_content__input_label = /*@__PURE__*/ _closure_get(10, ($scope) => $input_label($scope.a, $scope._.g), "a0", 0, "a7", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_label($scope);
	$catch_content__p($scope);
	$setup($scope.a);
};
const $catch_content__p = /*@__PURE__*/ _closure_get(12, ($scope) => $input_promise($scope.a, $scope._.i), "a1");
const $catch_content = _content$1("a5", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $catch_content__setup);
const $p = /*@__PURE__*/ _fill_let("a8", 8, /* @__PURE__ */ _closure($catch_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a9", 9, ($scope) => _attr($scope.b, "disabled", !$scope.j));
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
