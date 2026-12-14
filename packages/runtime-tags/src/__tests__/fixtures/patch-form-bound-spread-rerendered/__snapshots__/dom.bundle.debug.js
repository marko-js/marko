// tags/check-box.marko
const $template$2 = "<input type=checkbox>";
const $walks$2 = " b";
const $setup$2 = ($_) => {};
const $input__script$1 = _script("__tests__/tags/check-box.marko_0_input#2", ($scope) => _attrs_script($scope, "#input/0"));
const $input$2 = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs_partial($scope, "#input/0", $scope.input, { type: 1 }, _controllable_input);
	$input__script$1($scope);
});
var check_box_default = /*@__PURE__*/ _template("__tests__/tags/check-box.marko", $template$2, " b", 0, $input$2);

// tags/text-field.marko
const $template$1 = "<input>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input__script = _script("__tests__/tags/text-field.marko_0_input#2", ($scope) => _attrs_script($scope, "#input/0"));
const $input$1 = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs($scope, "#input/0", $scope.input, _controllable_input);
	$input__script($scope);
});
var text_field_default = /*@__PURE__*/ _template("__tests__/tags/text-field.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<form>${_w0}${_w1}</form><p><!> <!></p>`)($template$2, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `D/${_w0}&/${_w1}&lD%c%l`)(" b", " b");
const $setup = ($_) => {};
const $input_error__OR__on = /*@__PURE__*/ _or(11, ($scope) => $input$2($scope["#childScope/0"], {
	name: "on",
	title: $scope.input_error,
	checked: $scope.on,
	checkedChange: $checkedChange($scope)
}), "__tests__/template.marko_0_input_error#9_on#10/setup");
const $on = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_on#10/fill", "on/10", ($scope) => {
	_text($scope["#text/2"], String($scope.on));
	$input_error__OR__on($scope);
});
const $input_post_on = $on;
const $input_error__OR__title = /*@__PURE__*/ _or(13, ($scope) => $input$1($scope["#childScope/1"], {
	name: "title",
	placeholder: $scope.input_error,
	value: $scope.title,
	valueChange: $valueChange($scope)
}), "__tests__/template.marko_0_input_error#9_title#12/setup");
const $title = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_title#12/fill", "title/12", ($scope) => {
	_text($scope["#text/3"], $scope.title);
	$input_error__OR__title($scope);
});
const $input_post_title = $title;
const $input_error = /*@__PURE__*/ _const("input_error", ($scope) => {
	$input_error__OR__on($scope);
	$input_error__OR__title($scope);
});
const $input = ($scope, input) => {
	$input_post($scope, input.post);
	$input_error($scope, input.error);
};
const $input_post = ($scope, input_post) => {
	$input_post_on($scope, input_post?.on);
	$input_post_title($scope, input_post?.title);
};
const $checkedChange = ($scope) => (_new_on) => $on($scope, _new_on);
const $valueChange = ($scope) => (_new_title) => $title($scope, _new_title);
_resumed["__tests__/template.marko_0/checkedChange"] = $checkedChange;
_resumed["__tests__/template.marko_0/valueChange"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
