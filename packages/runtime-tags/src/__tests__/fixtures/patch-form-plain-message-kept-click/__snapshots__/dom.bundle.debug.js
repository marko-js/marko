// template.marko
const $template = "<ul></ul><!><button class=open>Write</button>";
const $walks = " b%b b";
const $for_content__$params = ($scope, message) => _text($scope["#text/0"], message?.text);
const $if = /*@__PURE__*/ _if("#text/1", "<form method=post><textarea name=text></textarea><button>Send</button></form>");
const $writing = /*@__PURE__*/ _fill("__tests__/template.marko/fill/writing#1", /*@__PURE__*/ _fill_let("writing/6", ($scope) => $if($scope, $scope.writing ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$writing($scope, true);
}));
function $setup($scope) {
	$writing($scope, false);
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of("#ul/0", "<li> </li>", "D ", 0, $for_content__$params);
const $input_messages = ($scope, input_messages) => $for($scope, [input_messages, "id"]);
const $input = ($scope, input) => $input_messages($scope, input.messages);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
