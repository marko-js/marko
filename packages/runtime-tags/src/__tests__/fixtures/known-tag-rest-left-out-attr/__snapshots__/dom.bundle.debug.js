// tags/tile.marko
const $template$3 = "<p><!> <!></p>";
const $walks$3 = "D%c%l";
const $setup$3 = ($_) => {};
const $input_name$1 = ($scope, input_name) => _text($scope["#text/0"], String(input_name));
const $input_id$1 = ($scope, input_id) => _text($scope["#text/1"], input_id);
const $input$3 = ($scope, input) => {
	$input_name$1($scope, input.name);
	$input_id$1($scope, input.id);
};
var tile_default = /*@__PURE__*/ _template("__tests__/tags/tile.marko", $template$3, $walks$3, 0, $input$3);

// tags/row.marko
const $template$2 = /*@__PURE__*/ ((_w0) => `<b> </b>${_w0}`)($template$3);
const $walks$2 = /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)($walks$3);
const $setup$2 = ($_) => {};
const $name = ($scope, name) => _text($scope["#text/0"], name);
const $rest_name$1 = ($scope, rest_name) => $input_name$1($scope["#childScope/1"], rest_name);
const $rest_id = ($scope, rest_id) => $input_id$1($scope["#childScope/1"], rest_id);
const $input$2 = ($scope, input) => {
	$rest$1($scope, (({ name, ...rest }) => rest)(input));
	$name($scope, input.name);
};
const $rest$1 = ($scope, rest) => {
	$rest_name$1($scope, rest.name);
	$rest_id($scope, rest.id);
};
var row_default = /*@__PURE__*/ _template("__tests__/tags/row.marko", $template$2, $walks$2, 0, $input$2);

// tags/badge.marko
const $template$1 = "<i> </i>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $rest_name = ($scope, rest_name) => _text($scope["#text/0"], String(rest_name));
const $input$1 = ($scope, input) => $rest($scope, (({ name, ...rest }) => rest)(input));
const $rest = ($scope, rest) => $rest_name($scope, rest.name);
var badge_default = /*@__PURE__*/ _template("__tests__/tags/badge.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$2, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)($walks$2, "D l");
const $input_name = ($scope, input_name) => $name($scope["#childScope/0"], input_name);
const $input_id = ($scope, input_id) => $rest_id($scope["#childScope/0"], input_id);
function $setup($scope) {
	$rest_name$1($scope["#childScope/0"]);
	$rest_name($scope["#childScope/1"]);
}
const $input = ($scope, input) => {
	$input_name($scope, input.name);
	$input_id($scope, input.id);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
