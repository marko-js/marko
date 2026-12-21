// tags/panel.marko
const $template = "<em> </em>";
const $fmt2 = /*@__PURE__*/ _const(4, /* @__PURE__ */ _fill_global("b1", /*@__PURE__*/ _global_or(5, ($scope) => _text($scope.a, $scope.e($scope.$.brand))), "brand"));
const $input_unit = /*@__PURE__*/ _const(3, ($scope) => $fmt2($scope, $fmt($scope)));
const $fmt = ($scope) => (b) => b + $scope.d;
_resumed[_filled_id("b0 d")] = $fmt;

// template.marko
const $catch_content__setup = ($scope) => $input_unit($scope.a, "km");
const $catch_content = _content$1("a1", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $catch_content__setup);
