// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $if_content__loud__$global_brand__script = _fill_global_script("__tests__/template.marko_1_$global_brand#0:7_loud#0", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", _debug_global_read($scope.$global, "brand"), $scope.loud);
}, 1, "brand");
const $if_content__loud__$global_brand = $if_content__loud__$global_brand__script;
const $if_content__loud = /*@__PURE__*/ _const("loud", $if_content__loud__$global_brand);
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko_1_$global_brand#0:7", ($scope) => $if_content__loud($scope, $scope.$global.brand + "!"), "brand");
const $if_content__setup = $if_content__setup__$global_brand;
const $if = /*@__PURE__*/ _if("#text/1", 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#2/fill", "open/2", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
