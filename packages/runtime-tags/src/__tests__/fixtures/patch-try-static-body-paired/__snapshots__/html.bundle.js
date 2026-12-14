// template.marko
const $setup = [[[
	"Tb",
	"a3",
	"",
	"a0"
], [
	"Tc",
	"a2",
	"a1"
]]];
_shells({
	a1: "a1",
	a2: "a2,<b>static</b>",
	a3: "a3,<em>static</em>",
	a: [$setup, ";E l%b%;<main><p> </p><!><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><p>${_text_mark($scope0_id, "a", input.x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		_scope_id();
		_html("<em>static</em>");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, void 0, "a0");
	_try($scope0_id, "c", () => {
		_scope_reason();
		_scope_id();
		_html("<b>static</b>");
	}, void 0, (e) => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<s>${_text_mark($scope4_id, "a", e.message, 1, 4, 0)}</s>`);
		_scope($scope4_id, {});
	}, 0, "a1", "a2");
	_html("</main>");
	_scope($scope0_id, {});
}, 1);
