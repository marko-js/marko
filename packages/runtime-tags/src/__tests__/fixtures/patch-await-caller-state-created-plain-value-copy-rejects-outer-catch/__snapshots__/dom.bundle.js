// tags/show-await.marko
const $await_content2__$params = ($scope, y) => _text($scope.a, y);
const $catch_content$1 = _content$1("b1", "<i>caught</i>");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content2__$params);
const $try_content__input_inner = /*@__PURE__*/ _closure_get(5, ($scope) => $try_content__await_promise($scope, $scope._._.e), "b0", ($scope) => $scope._._);
const $await_content__$params = ($scope, x) => _text($scope.a, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;
const $input_inner__closure = /*@__PURE__*/ _closure($try_content__input_inner);
const $input_inner = /*@__PURE__*/ _const(4, $input_inner__closure);

// template.marko
const $catch_content = _content$1("a3", "<u>outer caught</u>");
const $if_content__p = /*@__PURE__*/ _closure_get(9, ($scope) => $input_promise($scope.a, $scope._._.g), "a0", ($scope) => $scope._._);
const $if_content__q = /*@__PURE__*/ _closure_get(10, ($scope) => $input_inner($scope.a, $scope._._.h), "a1", ($scope) => $scope._._);
const $p = _fill_let("a6", 6, /* @__PURE__ */ _closure($if_content__p));
const $q = _fill_let("a7", 7, /* @__PURE__ */ _closure($if_content__q));
