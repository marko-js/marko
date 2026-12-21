// tags/fmt-view.marko
const $template = "<em> </em>";
const $input__$global_brand = /*@__PURE__*/ _fill_global("b0", /*@__PURE__*/ _global_or(3, ($scope) => _text($scope.a, $scope.c.fn($scope.$.brand))), "brand");
const $input = /*@__PURE__*/ _const(2, $input__$global_brand);

// template.marko
const $catch_content__unit = /*@__PURE__*/ _const(1, ($scope) => $input($scope.a, { fn: $fmt($scope) }));
const $catch_content = _content$1("a2", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), /* @__PURE__ */ _fill_global("a4", ($scope) => $catch_content__unit($scope, $scope.$.unit), "unit"));
const $fmt = /*@__PURE__*/ _register("a0", ($scope) => (b) => b + $scope.b);
