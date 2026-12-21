// tags/show-await.marko
function mark(calls, value) {
	calls.push(value);
	return value;
}
const $await_content__a = ($scope, a) => _text($scope.c, a);
const $await_content__x_name__OR__calls__OR__$a = /*@__PURE__*/ _or_setup("b2", 11, ($scope) => $await_content__a($scope, void 0 !== $scope.k ? $scope.k : mark($scope.h, $scope.g)), 2);
const $await_content__x_name__OR__calls = /*@__PURE__*/ _or_setup("b1", 8, ($scope) => _text($scope.b, mark($scope.h, $scope.g)));
const $await_content__x_name = /*@__PURE__*/ _const(6, ($scope) => {
	$await_content__x_name__OR__calls__OR__$a($scope);
	$await_content__x_name__OR__calls($scope);
});
const $await_content__$params = ($scope, x) => $await_content__x_name($scope, x?.name);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $p = _fill("a0", /*@__PURE__*/ _let(4, ($scope) => $input_promise($scope.a, $scope.e)));
