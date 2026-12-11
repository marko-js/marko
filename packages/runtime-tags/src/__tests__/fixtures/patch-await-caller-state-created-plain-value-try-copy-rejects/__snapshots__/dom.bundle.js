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
const $if_content__p = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_promise($scope.a, $scope._.h), "a4");
const $if_content__q = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_inner($scope.a, $scope._.i), "a5");
const $p = _fill_let("a2", 7, $if_content__p);
const $q = _fill_let("a3", 8, $if_content__q);
