// tags/static-form.marko
const $template$2 = "<form method=POST action=/static><input name=static></form>";
const $walks$2 = "b";
const $setup$2 = ($_) => {};
var static_form_default = /*@__PURE__*/ _template("__tests__/tags/static-form.marko", $template$2, "b");

// tags/step-note.marko
const $template$1 = "<p> </p>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_step$1 = ($scope, input_step) => _text($scope["#text/0"], input_step);
const $input$1 = ($scope, input) => $input_step$1($scope, input.step);
var step_note_default = /*@__PURE__*/ _template("__tests__/tags/step-note.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<form method=POST action=/main><input name=main></form><!>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D l%b/${_w0}&`)("D l");
const $await_content__note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/note#2", "note/10", ($scope) => _attr_input_value($scope, "#input/1", $scope._.note, $valueChange($scope)));
const $await_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _attr_input_value_script($scope, "#input/1"));
const $await_content__setup = ($scope) => {
	$await_content__note($scope);
	$await_content__setup__script($scope);
};
const $await_content__thread = /*@__PURE__*/ _const("thread", ($scope) => _attr_input_value_default($scope, "#input/0", $scope.thread));
const $await_content__$params = $await_content__thread;
const $note__closure = /*@__PURE__*/ _closure($await_content__note);
const $note = /*@__PURE__*/ _fill("__tests__/template.marko/fill/note#3", /*@__PURE__*/ _fill_let("note/9", $note__closure));
const $input_note = $note;
const $input_main = /*@__PURE__*/ _const("input_main", ($scope) => _attr_input_value_default($scope, "#input/0", $scope.input_main));
const $await_content = /*@__PURE__*/ _await_content("#text/1", /*@__PURE__*/ ((_w0) => `<form method=POST action=/reply><input name=reply><input name=note></form>${_w0}`)($template$2), /*@__PURE__*/ ((_w0) => `D b l/${_w0}&`)("b"), $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $setup = $await_content;
const $input_thread = $await_promise;
const $input_step = ($scope, input_step) => $input_step$1($scope["#childScope/2"], input_step);
const $input = ($scope, input) => {
	$input_note($scope, input.note);
	$input_main($scope, input.main);
	$input_thread($scope, input.thread);
	$input_step($scope, input.step);
};
const $valueChange = ($scope) => (_new_note) => $note($scope._, _new_note);
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
