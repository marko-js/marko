// tags/show-await.marko
const $await_content2__$params = ($scope, y) => _text($scope.a, y);
const $await_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $await_content__input_inner = /*@__PURE__*/ _closure_get(6, ($scope) => $await_content__await_promise($scope, $scope._.e), "b1");
const $input_inner__closure = /*@__PURE__*/ _closure($await_content__input_inner);
const $input_inner = /*@__PURE__*/ _const(4, $input_inner__closure);

// template.marko
const $if_content__q = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_inner($scope.a, $scope._.h), "a4");
const $q = /*@__PURE__*/ _fill_let("a3", 7, $if_content__q);
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$q($scope, Promise.resolve("swapped"));
}));
