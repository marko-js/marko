// tags/show-await.marko
const $await_content3__$params = ($scope, z) => _text($scope.a, z);
const $catch_content2 = _content$1("b3", "<em>caught too</em>");
const $catch_content = _content$1("b1", "<i>caught</i>");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise(0, $await_content3__$params);
const $try_content2__input_inner = /*@__PURE__*/ _closure_get(7, ($scope) => $try_content2__await_promise($scope, $scope._._.f), "b2", ($scope) => $scope._._);
const $await_content__$params = ($scope, x) => _text($scope.a, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;
const $input_inner__closure = /*@__PURE__*/ _closure($try_content2__input_inner);
const $input_inner = /*@__PURE__*/ _const(5, $input_inner__closure);

// template.marko
const $if_content__p = /*@__PURE__*/ _if_closure(2, 0, ($scope) => $input_promise($scope.a, $scope._.i), "a6");
const $if_content__q = /*@__PURE__*/ _if_closure(2, 0, ($scope) => $input_inner($scope.a, $scope._.j), "a7");
const $p = /*@__PURE__*/ _fill_let("a3", 8, $if_content__p);
const $q = _fill_let("a4", 9, $if_content__q);
const $resolve = /*@__PURE__*/ _fill_let("a5", 10, ($scope) => _attr($scope.b, "disabled", !$scope.k));
const $setup__script = _script("a2", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.k("settled");
	});
});
