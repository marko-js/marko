// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $count = /*@__PURE__*/ _fill_let_change("__tests__/template.marko/fill/count#3", "count/2", ($scope) => _text($scope["#text/1"], $scope.count));
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#2"), ($scope) => $count($scope, $scope.$global.data.count, $valueChange), "data", "count", 0);
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$setup__$global_data($scope);
	$setup__script($scope);
}
function $valueChange() {}
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
