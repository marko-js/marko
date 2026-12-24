// template.marko
const $template = "<button>Grow</button><p> </p>";
const $walks = " bD l";
const sizes = {
	s: "Small",
	l: "Large"
};
const $label = ($scope, label) => _text($scope["#text/1"], ["Small", "Large"].map((sizes) => sizes === label ? `[${sizes}]` : sizes).join(" "));
const $size = /*@__PURE__*/ _let("size/2", ($scope) => $label($scope, sizes[$scope.size]));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$size($scope, "l");
}));
function $setup($scope) {
	$size($scope, "s");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
