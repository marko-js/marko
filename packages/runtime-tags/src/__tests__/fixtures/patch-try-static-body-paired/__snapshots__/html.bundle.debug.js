// template.marko
const $template = "<main><p> </p><!><!></main>";
const $walks = "E l%b%l";
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_2*content"
], [
	"PatchTryBody:#text/2",
	"__tests__/template.marko_3*content",
	"__tests__/template.marko_4*content"
]]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content,<b>static</b>",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content,<em>static</em>",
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
	}, void 0, "__tests__/template.marko_2*content");
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<b>static</b>");
	}, void 0, (e) => {
		const $scope4_reason = _scope_reason();
		const $scope4_id = _scope_id();
		_html(`<s>${_text_mark($scope4_id, "#text/0", e.message, 1, 4, 0)}</s>`);
		_scope($scope4_id, {}, "__tests__/template.marko", "9:6");
	}, 0, "__tests__/template.marko_4*content", "__tests__/template.marko_3*content");
	_html("</main>");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
