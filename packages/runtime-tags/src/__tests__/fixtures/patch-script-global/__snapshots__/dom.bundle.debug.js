// template.marko
const $template = "<main><h1> </h1></main>";
const $walks = "E m";
const $setup__$global_brand__script = _fill_global_resume("__tests__/template.marko/effect#0", _script_patch("__tests__/template.marko/effect#0", ($scope) => {
	{
		const el = document.querySelector("main");
		el.dataset.log = (el.dataset.log || "") + "[" + $scope.$global.brand + "]";
	}
}), "brand");
const $setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#1", ($scope) => {
	_text($scope["#text/0"], $scope.$global.brand);
	$setup__$global_brand__script($scope);
}, "brand");
const $setup = $setup__$global_brand;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "E m", $setup);
