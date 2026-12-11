// tags/show-await.marko
const $await_content2__$params = ($scope, y) => _text($scope.a, y);
const $catch_content = _content$1("b1", "<i>caught</i>");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $try_content__input_inner = /*@__PURE__*/ _closure_get(7, ($scope) => $try_content__await_promise($scope, $scope._._.f), "b0", ($scope) => $scope._._);
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;
const $input_inner__closure = /*@__PURE__*/ _closure($try_content__input_inner);
const $input_inner = /*@__PURE__*/ _const(5, $input_inner__closure);

// template.marko
const $placeholder_content = _content$1("a6", "<em>loading</em>");
const $if_content__p = /*@__PURE__*/ _closure_get(14, ($scope) => $input_promise($scope.a, $scope._._.j), "a1", ($scope) => $scope._._);
const $if_content__q = /*@__PURE__*/ _closure_get(15, ($scope) => $input_inner($scope.a, $scope._._.k), "a2", ($scope) => $scope._._);
const $p = /*@__PURE__*/ _fill_let("a9", 9, /* @__PURE__ */ _closure($if_content__p));
const $q = _fill_let("a10", 10, /* @__PURE__ */ _closure($if_content__q));
const $resolve = /*@__PURE__*/ _fill_let("a11", 11, ($scope) => _attr($scope.b, "disabled", !$scope.l));
const $setup__script = _script("a7", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.l("settled");
	});
});
