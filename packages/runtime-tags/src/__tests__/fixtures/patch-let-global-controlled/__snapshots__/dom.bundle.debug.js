// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $count = /*@__PURE__*/ _fill_let_change("__tests__/template.marko_0_count#2/fill", "count/2", ($scope) => _text($scope["#text/1"], $scope.count));
const $setup__$global_data = /*@__PURE__*/ _fill_global_path("__tests__/template.marko_0_$global_data#4", ($scope) => $count($scope, $scope.$global.data.count, $valueChange), "data", "count");
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$setup__$global_data($scope);
	$setup__script($scope);
}
function $valueChange() {}
_resumed["__tests__/template.marko_0/valueChange"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
