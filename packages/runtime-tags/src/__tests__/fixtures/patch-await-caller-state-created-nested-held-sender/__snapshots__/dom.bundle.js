// tags/show-await.marko
const $await_content3__$params = ($scope, z) => _text($scope.a, z);
const $catch_content = _content$1("b1", "<u>caught</u>");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content3__$params);
const $try_content__input_deep = /*@__PURE__*/ _closure_get(9, ($scope) => $try_content__await_promise($scope, $scope._._._.g), "b0", ($scope) => $scope._._._);
const $await_content2__$params = ($scope, y) => _text($scope.b, y);
const $await_content__await_promise = /*@__PURE__*/ _await_promise(2, $await_content2__$params);
const $await_content__input_inner = /*@__PURE__*/ _closure_get(8, ($scope) => $await_content__await_promise($scope, $scope._.f), "b4");
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;
const $input_inner__closure = /*@__PURE__*/ _closure($await_content__input_inner);
const $input_inner = /*@__PURE__*/ _const(5, $input_inner__closure);
const $input_deep__closure = /*@__PURE__*/ _closure($try_content__input_deep);
const $input_deep = /*@__PURE__*/ _const(6, $input_deep__closure);

// template.marko
const $if_content__p = /*@__PURE__*/ _if_closure(3, 0, ($scope) => $input_promise($scope.a, $scope._.l), "a8");
const $if_content__q = /*@__PURE__*/ _if_closure(3, 0, ($scope) => $input_inner($scope.a, $scope._.m), "a9");
const $if_content__d = /*@__PURE__*/ _if_closure(3, 0, ($scope) => $input_deep($scope.a, $scope._.n), "a10");
const $p = /*@__PURE__*/ _fill_let("a3", 11, $if_content__p);
const $q = /*@__PURE__*/ _fill_let("a4", 12, $if_content__q);
const $d = _fill_let("a5", 13, $if_content__d);
const $resolveP = /*@__PURE__*/ _fill_let("a6", 14);
const $resolveQ = /*@__PURE__*/ _fill_let("a7", 15);
const $setup__script = _script("a2", ($scope) => {
	_on($scope.a, "click", function() {
		$p($scope, new Promise((r) => {
			$resolveP($scope, r);
		}));
		$q($scope, new Promise((r) => {
			$resolveQ($scope, r);
		}));
	});
	_on($scope.b, "click", function() {
		$scope.o("P");
	});
	_on($scope.c, "click", function() {
		$scope.p("Q");
	});
});
