// template.marko
const $catch_content__fmt = /*@__PURE__*/ _const(2, /* @__PURE__ */ _fill_global("a2", ($scope) => _text($scope.a, $scope.c($scope.$.brand)), 3, "brand"));
const $catch_content__unit = /*@__PURE__*/ _const(1, ($scope) => $catch_content__fmt($scope, $fmt($scope)));
const $catch_content = _content$1("a4", "<em> </em>", "D ", /* @__PURE__ */ _fill_global("a1", ($scope) => $catch_content__unit($scope, $scope.$.unit), "unit"));
const $fmt = /*@__PURE__*/ _register("a0", ($scope) => (b) => b + $scope.b);
