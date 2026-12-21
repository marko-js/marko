// template.marko
const $template = "<p> </p><div></div>";
const $walks = "D l b";
const $setup__$global_x = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_x#1", ($scope) => _text($scope["#text/0"], $scope.$global.x), "x");
const $setup__$global_cspNonce__script = _fill_global_resume("__tests__/template.marko/effect#0", _script_patch("__tests__/template.marko/effect#0", ($scope) => {
	_debug_el_read($scope["#div/1"]).textContent = $scope.$global.cspNonce;
	_debug_el_read($scope["#div/1"]).dataset.runs = String(+(_debug_el_read($scope["#div/1"]).dataset.runs || 0) + 1);
}), "cspNonce");
const $setup__$global_cspNonce = $setup__$global_cspNonce__script;
function $setup($scope) {
	$setup__$global_x($scope);
	$setup__$global_cspNonce($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
