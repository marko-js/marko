// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $if_content__setup = ($scope) => {
	$Panel_content__setup($scope["#childScope/0"]);
	$Panel_content__unit($scope["#childScope/0"], "km");
};
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ");
const $Panel_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $Panel_content__setup = $await_content;
const $Panel_content__unit__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#3", /*@__PURE__*/ _global_or(4, ($scope) => $Panel_content__await_promise($scope, resolveAfter(_debug_global_read($scope.$global, "brand") + $scope.unit, 1))), "brand");
const $Panel_content__unit = /*@__PURE__*/ _const("unit", $Panel_content__unit__$global_brand);
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => $Panel_content__unit($scope, $temp.unit);
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Panel_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
