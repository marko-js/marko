// template.marko
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a2", "<em> </em>", "D ", 0, $catch_content__$params);
const $await_content__$params = ($scope, x) => _text($scope.a, x);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__p = /*@__PURE__*/ _closure_get_setup("a0", 8, ($scope) => $try_content__await_promise($scope, $scope._.g));
const $p = _fill("a3", /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($try_content__p)));
