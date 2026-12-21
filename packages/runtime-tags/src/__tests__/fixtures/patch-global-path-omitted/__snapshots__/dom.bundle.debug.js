// template.marko
const $template = "<div></div><p> </p>";
const $walks = " bD l";
const $setup__$global_o_x__script = _fill_global_resume(/*@__PURE__*/ _global_path("__tests__/template.marko/effect#0"), _script_patch("__tests__/template.marko/effect#0", ($scope) => _debug_el_read($scope["#div/0"]).append($scope.$global.o.x)), "o", "x", 0);
const $setup__$global_o_x = $setup__$global_o_x__script;
const $setup__$global_k = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_k#1", ($scope) => _text($scope["#text/1"], $scope.$global.k), "k");
function $setup($scope) {
	$setup__$global_o_x($scope);
	$setup__$global_k($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
