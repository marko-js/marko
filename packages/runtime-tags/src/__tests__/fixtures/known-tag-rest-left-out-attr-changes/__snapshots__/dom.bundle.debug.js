// tags/tile.marko
const $template$2 = "<p><!> <!></p>";
const $walks$2 = "D%c%l";
const $setup$2 = ($_) => {};
const $input_name = ($scope, input_name) => _text($scope["#text/0"], String(input_name));
const $input_id = ($scope, input_id) => _text($scope["#text/1"], input_id);
const $input$1 = ($scope, input) => {
	$input_name($scope, input.name);
	$input_id($scope, input.id);
};
var tile_default = /*@__PURE__*/ _template("__tests__/tags/tile.marko", $template$2, $walks$2, 0, $input$1);

// tags/row.marko
const $template$1 = $template$2;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2);
const $setup$1 = ($_) => {};
const $rest_name = ($scope, rest_name) => $input_name($scope["#childScope/0"], rest_name);
const $rest_id = ($scope, rest_id) => $input_id($scope["#childScope/0"], rest_id);
const $input = ($scope, input) => $rest($scope, (({ name, ...rest }) => rest)(input));
const $rest = ($scope, rest) => {
	$rest_name($scope, rest.name);
	$rest_id($scope, rest.id);
};
var row_default = /*@__PURE__*/ _template("__tests__/tags/row.marko", $template$1, $walks$1, 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D l/${_w0}&`)($walks$1);
const $name = /*@__PURE__*/ _let("name/3", ($scope) => _text($scope["#text/1"], $scope.name));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$name($scope, $scope.name + "!");
}));
function $setup($scope) {
	$rest_id($scope["#childScope/2"], 1);
	$rest_name($scope["#childScope/2"]);
	$name($scope, "Ann");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
