// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content__unit__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#2", /*@__PURE__*/ _global_or(1, ($scope) => _text($scope["#text/0"], _debug_global_read($scope.$global, "brand") + $scope._.unit)), "brand");
const $if_content__unit = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__unit__$global_brand);
const $if_content__setup = $if_content__unit;
const $unit = /*@__PURE__*/ _const("unit");
const $if = /*@__PURE__*/ _if("#text/0", "<em> </em>", "D ", $if_content__setup);
const $setup__$global_show = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_show#0", ($scope) => $if($scope, $scope.$global.show ? 0 : 1), "show");
function $setup($scope) {
	$unit($scope, [1].map(String)[0]);
	$setup__$global_show($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
