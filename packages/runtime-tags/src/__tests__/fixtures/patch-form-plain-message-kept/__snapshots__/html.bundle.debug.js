// template.marko
const $template = "<ul></ul><form method=post><textarea name=text></textarea><button>Send</button></form>";
const $walks = " c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko; ;<ul></ul><form method=post><textarea name=text></textarea><button>Send</button></form>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;D ;<li> </li>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<ul>");
	_for_of(input.messages, (message) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_text_mark($scope1_id, "#text/0", message.text, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</li>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "2:4");
	}, "id", $scope0_id, "#ul/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 0);
	_html(`</ul>${_el_mark($scope0_id, "#ul/0")}<form method=post><textarea name=text></textarea><button>Send</button></form>`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
