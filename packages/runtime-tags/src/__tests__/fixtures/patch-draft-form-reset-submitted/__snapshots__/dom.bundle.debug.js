// template.marko
const $template = "<form method=POST action=/save><input name=note><button>save</button><button type=reset>reset</button></form><a href=/other>other</a><p> </p>";
const $walks = "D lbD l";
const $note = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_note#5/fill", "note/5", ($scope) => {
	_attr_input_value($scope, "#input/0", $scope.note, $valueChange($scope));
	_text($scope["#text/1"], $scope.note);
});
const $input_note = $note;
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _attr_input_value_script($scope, "#input/0"));
const $setup = $setup__script;
const $input = ($scope, input) => $input_note($scope, input.note);
const $valueChange = ($scope) => (_new_note) => $note($scope, _new_note);
_resumed["__tests__/template.marko_0/valueChange"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
