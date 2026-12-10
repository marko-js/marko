// template.marko
const $template = "<h1> </h1><!><!>";
const $walks = "D l%c";
const $setup = [[["PatchAwaitBody:#text/1", "__tests__/template.marko_1*content"]]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";D l%;<h1> </h1><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<h1>${_text_mark($scope0_id, "#text/0", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_await($scope0_id, "#text/1", globalThis.__AWAIT_FAILS__ ? rejectAfter(new Error("nope")) : resolveAfter("ok"), (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", x, 0, 0, 0)}</p>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
	}, 1, 0, 1, 0, 0, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
