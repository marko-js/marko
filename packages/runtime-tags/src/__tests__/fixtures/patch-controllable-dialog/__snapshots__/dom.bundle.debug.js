// template.marko
const $template = "<main><dialog><p>Body</p></dialog></main>";
const $walks = "D l";
const $input_open = /*@__PURE__*/ _const("input_open", ($scope) => _attr_dialog_open($scope, "#dialog/0", $scope.input_open, $openChange));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _attr_dialog_open_script($scope, "#dialog/0"));
const $setup = $setup__script;
const $input = ($scope, input) => $input_open($scope, input.open);
function $openChange(next) {
	document.querySelector("main").dataset.open = String(next);
}
_resumed["__tests__/template.marko/fn/$openChange#0"] = $openChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D l", $setup, $input);
