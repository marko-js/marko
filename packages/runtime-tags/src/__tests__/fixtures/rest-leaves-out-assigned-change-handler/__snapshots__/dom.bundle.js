// tags/field.marko
const $rest_valueChange = ($scope, rest_valueChange) => {
	_text($scope.a, typeof rest_valueChange);
	$rest_valueChange2($scope, rest_valueChange);
};
const $rest_valueChange2 = ($scope, rest_valueChange) => _text($scope.b, typeof rest_valueChange);
const $rest = ($scope, rest) => {
	_text($scope.c, Object.keys(rest).join());
	$rest_valueChange($scope, rest.valueChange);
};
const $input_label = ($scope, input_label) => {
	_text($scope.d, input_label);
	$input_label2($scope, input_label);
	$input_label3($scope, input_label);
};
const $input_label2 = ($scope, input_label) => _text($scope.e, input_label);
const $unpicked = ($scope, unpicked) => _text($scope.f, Object.keys(unpicked).join());
const $input_label3 = ($scope, input_label) => _text($scope.g, input_label);
const $inner = ($scope, inner) => _text($scope.h, Object.keys(inner).join());
const $input = ($scope, input) => {
	$rest($scope, (({ value, valueChange, ...rest }) => rest)(input));
	$unpicked($scope, (({ label, ...unpicked }) => unpicked)(input));
	$inner($scope, (({ label, value, valueChange, ...inner }) => inner)(input));
	$input_label($scope, input.label);
};

// template.marko
const $label = /*@__PURE__*/ _let(2, ($scope) => $input($scope.a, {
	value: 1,
	valueChange: function() {},
	label: $scope.c
}));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$label($scope, $scope.c + "!");
}));
