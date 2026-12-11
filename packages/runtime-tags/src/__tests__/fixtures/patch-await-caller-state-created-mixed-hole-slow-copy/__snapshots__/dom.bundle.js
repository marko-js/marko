// tags/show-await.marko
const $await_content__input_label__OR__input_other = /*@__PURE__*/ _or(2, ($scope) => _text($scope.a, $scope._.e + ":" + $scope._.f), "b2");
const $await_content__input_other = /*@__PURE__*/ _closure_get(7, $await_content__input_label__OR__input_other, "b1");
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;
const $input_other__closure = /*@__PURE__*/ _closure($await_content__input_other);
const $input_other = /*@__PURE__*/ _const(5, $input_other__closure);

// template.marko
const $if_content__q = /*@__PURE__*/ _if_closure(2, 0, ($scope) => $input_other($scope.a, $scope._.i), "a5");
const $if_content__p = /*@__PURE__*/ _if_closure(2, 0, ($scope) => $input_promise($scope.a, $scope._.j), "a6");
const $q = /*@__PURE__*/ _fill_let("a3", 8, $if_content__q);
const $setup__script = _script("a2", ($scope) => {
	_on($scope.a, "click", function() {
		$q($scope, "q1");
	});
	_on($scope.b, "click", function() {
		$p($scope, Promise.resolve("swapped"));
	});
});
const $p = /*@__PURE__*/ _fill_let("a4", 9, $if_content__p);
