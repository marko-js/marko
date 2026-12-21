// tags/fmt-view.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input__$global_brand = /*@__PURE__*/ _fill_global("__tests__/tags/fmt-view.marko/global/$global_brand#0", /*@__PURE__*/ _global_or(3, ($scope) => _text($scope["#text/0"], $scope.input.fn(_debug_global_read($scope.$global, "brand")))), "brand");
const $input = /*@__PURE__*/ _const("input", $input__$global_brand);
var fmt_view_default = /*@__PURE__*/ _template("__tests__/tags/fmt-view.marko", $template$1, "D l", 0, $input);

// template.marko
const $template = "<!><!><button>t</button>";
const $walks = "b%b b";
const $if_content__unit = /*@__PURE__*/ _const("unit", ($scope) => $input($scope["#childScope/0"], { fn: $fmt($scope) }));
const $if_content__setup__$global_unit = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_unit#3", ($scope) => $if_content__unit($scope, $scope.$global.unit), "unit");
const $if_content__setup = $if_content__setup__$global_unit;
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $fmt = /*@__PURE__*/ _register("__tests__/template.marko/fn/$fmt#0", ($scope) => (b) => b + $scope.unit);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
