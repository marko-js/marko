// template.marko
const $template = "<main><p> </p></main><button> </button>";
const $walks = " E m D l";
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#3", /*@__PURE__*/ _fill_let("n/4", ($scope) => _text($scope["#text/3"], $scope.n)));
const $setup__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/template.marko/global/$global_data#2"), ($scope) => _text($scope["#text/1"], $scope.$global.data.title), "data", "title", 0);
const $setup__$global__script = _fill_global_resume("__tests__/template.marko/effect#1", _script_patch("__tests__/template.marko/effect#1", ($scope) => {
	{
		const g = $scope.$global;
		_debug_el_read($scope["#main/0"]).dataset.runs = String(+(_debug_el_read($scope["#main/0"]).dataset.runs || 0) + 1);
	}
}), "");
const $setup__$global = $setup__$global__script;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__$global_data($scope);
	$setup__$global($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
