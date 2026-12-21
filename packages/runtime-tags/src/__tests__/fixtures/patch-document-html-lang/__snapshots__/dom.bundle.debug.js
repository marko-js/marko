// template.marko
const $template = "<!><html><head><title></title></head><body><h1> </h1><button> </button></body></html>";
const $walks = "b E lE l D n";
const $input_lang = ($scope, input_lang) => _attr($scope["#html/0"], "lang", input_lang);
const $input_title = ($scope, input_title) => {
	_text_content($scope["#title/1"], input_title);
	_text($scope["#text/2"], input_title);
};
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/9", ($scope) => _text($scope["#text/4"], $scope.n)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/3"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_lang($scope, input.lang);
	$input_title($scope, input.title);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
