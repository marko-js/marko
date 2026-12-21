// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__unit__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#2", /*@__PURE__*/ _global_or(2, ($scope) => $if_content__await_promise($scope, resolveAfter(_debug_global_read($scope.$global, "brand") + $scope.unit, 1))), "brand");
const $if_content__unit = /*@__PURE__*/ _const("unit", $if_content__unit__$global_brand);
const $if_content__setup = ($scope) => {
	$await_content($scope);
	$if_content__unit($scope, "km");
};
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
