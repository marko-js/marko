// template.marko
const $template = "<main><p> </p><!><!></main>";
const $walks = "E l%b%l";
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko/shell#2",
	"",
	"__tests__/template.marko/content#0"
], [
	"PatchTryBody:#text/2",
	"__tests__/template.marko/shell#3",
	"__tests__/template.marko/content#1"
]]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3,<b>static</b>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2,<em>static</em>",
	"__tests__/template.marko": [$setup, ";E l%b%;<main><p> </p><!><!></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><p>${_text_mark($scope0_id, "#text/0", input.x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<em>static</em>");
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<i>loading</i>");
	}, void 0, "__tests__/template.marko/content#0");
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<b>static</b>");
	}, void 0, (e) => {
		const $scope4_reason = _scope_reason();
		const $scope4_id = _scope_id();
		_html(`<s>${_text_mark($scope4_id, "#text/0", e.message, 1, 4, 0)}</s>`);
		_scope($scope4_id, {}, "__tests__/template.marko", "9:6");
	}, 0, "__tests__/template.marko/content#1", "__tests__/template.marko/shell#3");
	_html("</main>");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
