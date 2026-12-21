// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $if = /*@__PURE__*/ _if("#text/0", "<p>big</p>");
const $count__$global_enabled = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_enabled#1", /*@__PURE__*/ _global_or(3, ($scope) => $if($scope, _debug_global_read($scope.$global, "enabled") && $scope.count > 1 ? 0 : 1)), "enabled");
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/2", $count__$global_enabled));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
