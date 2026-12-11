// tags/show-await.marko
const $await_content__$params = ($scope, y) => _text($scope.a, y);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $placeholder_content = _content$1("a6", "<em>loading</em>");
const $if_content__q = /*@__PURE__*/ _closure_get(9, ($scope) => $input_promise($scope.a, $scope._._._.g), "a0", ($scope) => $scope._._._);
const $q = _fill_let("a7", 6, /* @__PURE__ */ _closure($if_content__q));
