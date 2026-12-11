// tags/show-await.marko
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("b3", " ", " ", 0, $catch_content__$params);
const $try_content__m = /*@__PURE__*/ _fill_let("b2", 3, ($scope) => _text($scope.b, $scope.d));
const $try_content__x = /*@__PURE__*/ _closure_get(3, ($scope) => {
	_text($scope.c, $scope._.c);
	$try_content__m($scope, $scope._.c);
}, "b1");
const $try_content__setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$try_content__m($scope, $scope.d + "!");
}));
const $await_content__$params = /* @__PURE__ */ _const(2, /* @__PURE__ */ _closure($try_content__x));
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $placeholder_content = _content$1("a4", "<em>loading</em>");
const $if_content__p = /*@__PURE__*/ _closure_get(10, ($scope) => $input_promise($scope.a, $scope._._.h), "a0", ($scope) => $scope._._);
const $p = /*@__PURE__*/ _fill_let("a6", 7, /* @__PURE__ */ _closure($if_content__p));
const $resolve = /*@__PURE__*/ _fill_let("a7", 8, ($scope) => _attr($scope.b, "disabled", !$scope.i));
const $setup__script = _script("a5", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.i("settled");
	});
});
