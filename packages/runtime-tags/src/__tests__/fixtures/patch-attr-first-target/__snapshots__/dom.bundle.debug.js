// template.marko
const $template = "<div></div><span></span>";
const $walks = " b b";
const $setup = ($_) => {};
const $input_title = ($scope, input_title) => _attr($scope["#div/0"], "title", input_title);
const $input_value = ($scope, input_value) => _attr($scope["#div/0"], "data-x", input_value);
const $input_other = ($scope, input_other) => _attr($scope["#span/1"], "title", input_other);
const $input = ($scope, input) => {
	$input_title($scope, input.title);
	$input_value($scope, input.value);
	$input_other($scope, input.other);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
