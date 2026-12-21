// tags/field.marko
const $template$1 = "<p><!> <!></p><p><!> <!></p><p><!> <!></p><p><!> <!></p>";
const $walks$1 = "D%c%lD%c%lD%c%lD%c%l";
const $setup$1 = ($_) => {};
const $rest_valueChange = ($scope, rest_valueChange) => {
	_text($scope["#text/0"], typeof rest_valueChange);
	$rest_valueChange2($scope, rest_valueChange);
};
const $rest_valueChange2 = ($scope, rest_valueChange) => _text($scope["#text/1"], typeof rest_valueChange);
const $rest = ($scope, rest) => {
	_text($scope["#text/2"], Object.keys(rest).join());
	$rest_valueChange($scope, rest.valueChange);
};
const $input_label = ($scope, input_label) => {
	_text($scope["#text/3"], input_label);
	$input_label2($scope, input_label);
	$input_label3($scope, input_label);
};
const $input_label2 = ($scope, input_label) => _text($scope["#text/4"], input_label);
const $unpicked = ($scope, unpicked) => _text($scope["#text/5"], Object.keys(unpicked).join());
const $input_label3 = ($scope, input_label) => _text($scope["#text/6"], input_label);
const $inner = ($scope, inner) => _text($scope["#text/7"], Object.keys(inner).join());
const $input = ($scope, input) => {
	$rest($scope, (({ value, valueChange, ...rest }) => rest)(input));
	$unpicked($scope, (({ label, ...unpicked }) => unpicked)(input));
	$inner($scope, (({ label, value, valueChange, ...inner }) => inner)(input));
	$input_label($scope, input.label);
};
var field_default = /*@__PURE__*/ _template("__tests__/tags/field.marko", $template$1, $walks$1, 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>Update</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $label = /*@__PURE__*/ _let("label/2", ($scope) => $input($scope["#childScope/0"], {
	value: 1,
	valueChange: function() {},
	label: $scope.label
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$label($scope, $scope.label + "!");
}));
function $setup($scope) {
	$label($scope, "a");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
