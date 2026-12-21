// template.marko
const $catch_content__fmt = /*@__PURE__*/ _const(4, /* @__PURE__ */ _fill_global("a4", /*@__PURE__*/ _global_or(5, ($scope) => _text($scope.a, $scope.e($scope.$.brand))), "brand"));
const $catch_content__err_message = /*@__PURE__*/ _const(3, ($scope) => $catch_content__fmt($scope, $fmt($scope)));
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content$1("a2", "<em> </em>", "D ", 0, $catch_content__$params);
const $fmt = ($scope) => (b) => b + $scope.d;
_resumed[_filled_id("a0 d")] = $fmt;
