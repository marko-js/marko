// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $placeholder_content = _content_resume("__tests__/template.marko/content#5", "<i>loading</i>");
const $await_content__input_msg = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_msg#3", "input_msg/8", ($scope) => _attr_input_value_default($scope, "#input/0", $scope._._.input_msg), ($scope) => $scope._._);
const $await_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _attr_input_value_script($scope, "#input/1"));
const $await_content__setup = ($scope) => {
	$await_content__input_msg($scope);
	$await_content__note($scope);
	$await_content__setup__script($scope);
};
const $await_content__note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/note#4", "note/9", ($scope) => _attr_input_value($scope, "#input/1", $scope._._.note, $valueChange($scope)), ($scope) => $scope._._);
const $await_content__$params = ($scope, thread) => _text($scope["#text/2"], thread);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<form method=POST action=/send><input name=msg><input name=note></form><ul> </ul>", "D b lD ", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_thread = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_thread#1", "input_thread/7", ($scope) => $try_content__await_promise($scope, $scope._.input_thread));
const $try_content__setup = ($scope) => {
	$try_content__input_thread($scope);
	$await_content($scope);
};
const $note__closure = /*@__PURE__*/ _closure($await_content__note);
const $note = /*@__PURE__*/ _fill("__tests__/template.marko/fill/note#6", /*@__PURE__*/ _fill_let("note/6", $note__closure));
const $input_note = $note;
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_note($scope, input.note);
	$input_thread($scope, input.thread);
	$input_msg($scope, input.msg);
};
const $input_thread__closure = /*@__PURE__*/ _closure($try_content__input_thread);
const $input_thread = /*@__PURE__*/ _const("input_thread", $input_thread__closure);
const $input_msg__closure = /*@__PURE__*/ _closure($await_content__input_msg);
const $input_msg = /*@__PURE__*/ _const("input_msg", $input_msg__closure);
const $valueChange = ($scope) => (_new_note) => $note($scope._._, _new_note);
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
