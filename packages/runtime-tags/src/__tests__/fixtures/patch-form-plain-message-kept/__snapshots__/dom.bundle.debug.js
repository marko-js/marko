// template.marko
const $template = "<ul></ul><form method=post><textarea name=text></textarea><button>Send</button></form>";
const $walks = " c";
const $setup = ($_) => {};
const $for_content__$params = ($scope, message) => _text($scope["#text/0"], message?.text);
const $for = /*@__PURE__*/ _for_of("#ul/0", "<li> </li>", "D ", 0, $for_content__$params);
const $input_messages = ($scope, input_messages) => $for($scope, [input_messages, "id"]);
const $input = ($scope, input) => $input_messages($scope, input.messages);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " c", 0, $input);
