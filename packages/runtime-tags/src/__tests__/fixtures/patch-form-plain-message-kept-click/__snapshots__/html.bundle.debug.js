// template.marko
const $template = "<ul></ul><!><button class=open>Write</button>";
const $walks = " b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%b ;<ul></ul><!><button class=open>Write</button>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2;D ;<li> </li>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let writing = false;
	_html("<ul>");
	_for_of(input.messages, (message) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_text_mark($scope1_id, "#text/0", message.text, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</li>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "3:4");
	}, "id", $scope0_id, "#ul/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", $scope0_reason, 0);
	_html(`</ul>${_el_mark($scope0_id, "#ul/0")}`);
	_if(() => {
		if (writing) {
			const $scope2_id = _scope_id();
			_html("<form method=post><textarea name=text></textarea><button>Send</button></form>");
			_scope($scope2_id, {}, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_html(`<button class=open>Write</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/writing#1", writing);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
