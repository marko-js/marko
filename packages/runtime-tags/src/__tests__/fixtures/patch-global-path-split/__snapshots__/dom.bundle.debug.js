// template.marko
const $template = "<div></div><div></div><div></div>";
const $walks = " b b b";
const $setup__$global_o_x__script = _fill_global_resume(/*@__PURE__*/ _global_path("__tests__/template.marko/effect#2"), _script_patch("__tests__/template.marko/effect#2", ($scope) => _debug_el_read($scope["#div/0"]).append($scope.$global.o.x)), "o", "x", 0);
const $setup__$global_o_x = $setup__$global_o_x__script;
const $setup__$global_o__script = _fill_global_resume("__tests__/template.marko/effect#1", _script_patch("__tests__/template.marko/effect#1", ($scope) => _debug_el_read($scope["#div/1"]).textContent = JSON.stringify($scope.$global.o)), "o");
const $setup__$global_o = $setup__$global_o__script;
const $setup__$global_o__OR__$global_o_x__script = _fill_global_resume("__tests__/template.marko/effect#0", _script_patch("__tests__/template.marko/effect#0", ($scope) => _debug_el_read($scope["#div/2"]).textContent = $scope.$global.o.x + JSON.stringify($scope.$global.o)), "o");
const $setup__$global_o__OR__$global_o_x = $setup__$global_o__OR__$global_o_x__script;
function $setup($scope) {
	$setup__$global_o_x($scope);
	$setup__$global_o($scope);
	$setup__$global_o__OR__$global_o_x($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
