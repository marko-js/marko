// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
function boom(msg) {
	throw new Error(msg);
}
const $catch_content__unit__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#4", /*@__PURE__*/ _global_or(2, ($scope) => _text($scope["#text/0"], _debug_global_read($scope.$global, "brand") + $scope.unit)), "brand");
const $catch_content__unit = /*@__PURE__*/ _const("unit", $catch_content__unit__$global_brand);
const $catch_content__setup = ($scope) => $catch_content__unit($scope, "km");
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<em> </em>", "D ", $catch_content__setup);
const $try_content__setup = ($scope) => _text($scope["#text/0"], boom("x"));
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $if_content__setup = $if_content__try;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
