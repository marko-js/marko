// template.marko
const $template = "<form method=POST action=/save><input name=text></form><!><!>";
const $walks = "D l%c";
const $setup = ($_) => {};
const $await_content__value = /*@__PURE__*/ _fill("__tests__/template.marko/fill/value#4", /*@__PURE__*/ _fill_let("value/4", ($scope) => _text($scope["#text/1"], $scope.value)));
const $await_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$await_content__value($scope, $scope.value + "!");
}));
const $await_content__setup = $await_content__setup__script;
const $await_content__$params = ($scope, created) => $await_content__value($scope, created);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<button> </button>", " D ", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_created = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_created#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_created)));
const $if_content__setup = ($scope) => {
	$if_content__input_created._($scope);
	$await_content($scope);
};
const $input_text = /*@__PURE__*/ _const("input_text", ($scope) => _attr_input_value_default($scope, "#input/0", $scope.input_text));
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $input_created = /*@__PURE__*/ _const("input_created", ($scope) => {
	$if($scope, $scope.input_created ? 0 : 1);
	$if_content__input_created($scope);
});
const $input = ($scope, input) => {
	$input_text($scope, input.text);
	$input_created($scope, input.created);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
