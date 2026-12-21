// tags/fmt-view.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input__$global_brand = /*@__PURE__*/ _fill_global("__tests__/tags/fmt-view.marko/global/$global_brand#0", /*@__PURE__*/ _global_or(3, ($scope) => _text($scope["#text/0"], $scope.input.fn(_debug_global_read($scope.$global, "brand")))), "brand");
const $input = /*@__PURE__*/ _const("input", $input__$global_brand);
var fmt_view_default = /*@__PURE__*/ _template("__tests__/tags/fmt-view.marko", $template$1, "D l", 0, $input);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l");
const $unit = /*@__PURE__*/ _const("unit", ($scope) => $input($scope["#childScope/0"], { fn: $fmt($scope) }));
const $setup__$global_unit = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_unit#1", ($scope) => $unit($scope, $scope.$global.unit), "unit");
const $setup = $setup__$global_unit;
const $fmt = /*@__PURE__*/ _register("__tests__/template.marko/fn/$fmt#0", ($scope) => (b) => b + $scope.unit);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
