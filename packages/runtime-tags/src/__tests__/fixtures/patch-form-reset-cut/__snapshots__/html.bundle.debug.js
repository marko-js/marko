// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[["PatchAwaitBody:#text/0", "__tests__/template.marko_1*content"]]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D ;<form method=POST action=/send><input name=msg></form>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "#text/0", input.thread, (thread) => {
		const $scope1_id = _scope_id();
		_html(`<form method=POST action=/send><input${_attr_input_value($scope1_id, "#input/0", thread, 0, 1, $scope0_reason, 0)} name=msg>${_el_mark($scope1_id, "#input/0", _write_guard($scope0_reason, 0))}</form>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "1:2");
	}, 1, 0, 1, 0, $scope0_reason, 0);
}, 1);
