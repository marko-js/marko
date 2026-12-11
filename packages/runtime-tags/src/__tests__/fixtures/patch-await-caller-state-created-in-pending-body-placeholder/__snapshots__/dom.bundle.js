// tags/show-await.marko
const $await_content__$params$1 = ($scope, y) => _text($scope.a, y);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params$1);
const $input_promise = $await_promise;

// template.marko
const $placeholder_content = _content$1("a6", "<em>loading</em>");
const $if_content__q = /*@__PURE__*/ _closure_get(13, ($scope) => $input_promise($scope.a, $scope._._._.j), "a0", ($scope) => $scope._._._);
const $await_content__$params = ($scope, x) => _text($scope.a, x);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__p = /*@__PURE__*/ _closure_get(12, ($scope) => $try_content__await_promise($scope, $scope._.i), "a5");
const $p = /*@__PURE__*/ _fill_let("a8", 8, /* @__PURE__ */ _closure($try_content__p));
const $q = _fill_let("a9", 9, /* @__PURE__ */ _closure($if_content__q));
const $resolve = /*@__PURE__*/ _fill_let("a10", 10, ($scope) => _attr($scope.b, "disabled", !$scope.k));
const $setup__script = _script("a7", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.k("settled");
	});
});
