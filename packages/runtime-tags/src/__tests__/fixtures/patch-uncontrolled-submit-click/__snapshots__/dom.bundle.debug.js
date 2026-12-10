// template.marko
const $template = "<!><!><button class=open>Edit</button>";
const $walks = "b%b b";
const $if_content__input_label = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _attr_input_value($scope, "#input/0", $scope._.input_label, undefined, _attr_input_value_attribute_default), "__tests__/template.marko_1_input_label#0:4/setup");
const $if_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _attr_input_value_script($scope, "#input/0"));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<form><input type=submit></form>", "D ", $if_content__setup);
const $editing = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_editing#5/fill", "editing/5", ($scope) => $if($scope, $scope.editing ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$editing($scope, true);
}));
function $setup($scope) {
	$editing($scope, false);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
