// template.marko
const $template = "<main><h1> </h1></main>";
const $walks = "E m";
const $brand__script = _script_patch(_filled_id("__tests__/template.marko/effect/brand#0 brand"), ($scope) => document.querySelector("main").dataset.brand = $scope.brand);
const $brand = /*@__PURE__*/ _const("brand", ($scope) => {
	_text($scope["#text/0"], $scope.brand);
	$brand__script($scope);
});
const $setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#1", ($scope) => $brand($scope, $scope.$global.brand), "brand");
const $setup = $setup__$global_brand;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "E m", $setup);
