// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}</main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("D l");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/badge/index.marko
const $template = "<span> </span>";
const $walks = "D l";
const $setup__$global_brand__script = _fill_global_resume("__tests__/tags/badge/index.marko/effect#0", _script_patch("__tests__/tags/badge/index.marko/effect#0", ($scope) => {
	{
		const el = document.querySelector("main");
		el.dataset.log = (el.dataset.log || "") + "[" + $scope.$global.brand + "]";
	}
}), "brand");
const $setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/tags/badge/index.marko/global/$global_brand#1", ($scope) => {
	_text($scope["#text/0"], $scope.$global.brand);
	$setup__$global_brand__script($scope);
}, "brand");
const $setup = $setup__$global_brand;
var badge_default = /*@__PURE__*/ _template("__tests__/tags/badge/index.marko", $template, "D l", $setup);
