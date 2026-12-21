// template.marko
const $template = "<main><h1> </h1><h2> </h2><p> </p></main>";
const $walks = "E lD lD m";
function brandOf(g) {
	return g.brand;
}
const $name = ($scope, name) => _text($scope["#text/1"], name);
const $setup__$global = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global#0", ($scope) => {
	_text($scope["#text/0"], brandOf($scope.$global));
	$name($scope, brandOf($scope.$global));
}, "");
const $setup = $setup__$global;
const $input_name = ($scope, input_name) => _text($scope["#text/2"], input_name);
const $input = ($scope, input) => $input_name($scope, input.name);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
