// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $count__$global_brand__script = _fill_global_script("__tests__/template.marko_0_count#2_$global_brand#6", ($scope) => _debug_el_read($scope["#button/0"]).dataset.log = (_debug_el_read($scope["#button/0"]).dataset.log || "") + "[" + $scope.count + _debug_global_read($scope.$global, "brand") + "]", "brand");
const $count__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko_0_count#2_$global_brand#6", ($scope) => {
	_text($scope["#text/1"], $scope.count + _debug_global_read($scope.$global, "brand"));
	$count__$global_brand__script($scope);
}, 3, "brand");
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#2/fill", "count/2", $count__$global_brand);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
