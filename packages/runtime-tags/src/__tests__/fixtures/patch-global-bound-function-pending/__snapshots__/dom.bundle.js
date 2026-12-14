// tags/show-await.marko
const $placeholder_content = _content$1("b6", "<p>waiting</p>");
const $await_content__read__script = _script_patch("b3 e", ($scope) => console.log("through function", $scope.e()));
const $await_content__input_label__$global_theme__script = _fill_global_script_patch("b2 ^^e", ($scope) => console.log("direct", $scope._._.e, $scope.$.theme), "theme");
const $await_content__$params = ($scope, x) => _text($scope.a, x);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get(5, ($scope) => $try_content__await_promise($scope, $scope._.d), "b5");
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const(3, $input_promise__closure);
const $read = _bind_global("b0 ^^e", ($scope) => () => $scope._._.e + $scope.$.theme, "theme");

// template.marko
const $p = /*@__PURE__*/ _fill_let("a1", 6, ($scope) => $input_promise($scope.c, $scope.g));
const $resolve = /*@__PURE__*/ _fill_let("a2", 7, ($scope) => _attr($scope.b, "disabled", !$scope.h));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.h(42);
	});
});
