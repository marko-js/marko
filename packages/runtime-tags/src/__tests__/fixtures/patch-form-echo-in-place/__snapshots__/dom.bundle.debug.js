// template.marko
const $template = "<form><input name=title><textarea name=body></textarea><!></form><span> </span>";
const $walks = "D b b%lD l";
const $if_content__input_error = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_error#3", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => _text($scope["#text/0"], $scope._.input_error)));
const $if_content__setup = $if_content__input_error;
const $body = _let("body/10", ($scope) => {
	_attr_textarea_value($scope, "#textarea/1", $scope.body, $valueChange($scope));
	_text($scope["#text/3"], $scope.body);
});
const $input_values_body = ($scope, input_values_body) => $body($scope, input_values_body || "");
const $input_values_title = /*@__PURE__*/ _const("input_values_title", ($scope) => _attr_input_value_default($scope, "#input/0", $scope.input_values_title));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _attr_textarea_value_script($scope, "#textarea/1"));
const $setup = $setup__script;
const $if = /*@__PURE__*/ _if("#text/2", "<p> </p>", "D ", $if_content__setup);
const $input_error = /*@__PURE__*/ _const("input_error", ($scope) => {
	$if($scope, $scope.input_error ? 0 : 1);
	$if_content__input_error($scope);
});
const $input = ($scope, input) => {
	$input_values($scope, input.values);
	$input_error($scope, input.error);
};
const $input_values = ($scope, input_values) => {
	$input_values_body($scope, input_values?.body);
	$input_values_title($scope, input_values?.title);
};
const $valueChange = ($scope) => (_new_body) => $body($scope, _new_body);
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
