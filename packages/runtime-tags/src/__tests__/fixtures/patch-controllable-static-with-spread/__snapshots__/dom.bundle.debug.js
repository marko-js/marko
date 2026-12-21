// template.marko
const $template = "<input><p> </p>";
const $walks = " bD l";
const $input_rest__OR__text__script = _script("__tests__/template.marko/effect/input_rest+text#1", ($scope) => _attrs_script($scope, "#input/0"));
const $input_rest__OR__text = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_rest+text#3", 6, ($scope) => {
	_attrs($scope, "#input/0", {
		value: $scope.text,
		valueChange: $valueChange($scope),
		...$scope.input_rest
	}, _controllable_input);
	$input_rest__OR__text__script($scope);
});
const $text = /*@__PURE__*/ _fill("__tests__/template.marko/fill/text#2", /*@__PURE__*/ _fill_let("text/5", ($scope) => {
	_text($scope["#text/1"], $scope.text);
	$input_rest__OR__text($scope);
}));
function $setup($scope) {
	$text($scope, "init");
}
const $input_rest = /*@__PURE__*/ _const("input_rest", $input_rest__OR__text);
const $input = ($scope, input) => $input_rest($scope, input.rest);
const $valueChange = ($scope) => (_new_text) => $text($scope, _new_text);
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
