// template.marko
const $template = "<html lang=en><head><title>t</title></head><body><button> </button></body></html>";
const $walks = " DbD D n";
const $lang = /*@__PURE__*/ _let("lang/3", ($scope) => _text($scope["#text/2"], $scope.lang));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$lang($scope, _debug_el_read($scope["#html/0"]).lang);
}));
function $setup($scope) {
	$lang($scope, "");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
