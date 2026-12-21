// template.marko
const $template = "<button>t</button><!><div></div>";
const $walks = " b%b b";
const $if_content__setup__$global_o = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_o#3"), ($scope) => _text($scope["#text/0"], $scope.$global.o.x), "o", "x", 0);
const $if_content__setup = $if_content__setup__$global_o;
const $if = /*@__PURE__*/ _if("#text/1", "<p> </p>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/3", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__$global_o_x__OR__$global_k__script = _fill_global_resume(/*@__PURE__*/ _global_path("__tests__/template.marko/effect#0"), _script_patch("__tests__/template.marko/effect#0", ($scope) => _debug_el_read($scope["#div/2"]).textContent = $scope.$global.o.x + $scope.$global.k), "o", "x", 0, "k", 0);
const $setup__$global_o_x__OR__$global_k = $setup__$global_o_x__OR__$global_k__script;
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__$global_o_x__OR__$global_k($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
