// template.marko
const $template = "<main><p> </p><!></main>";
const $walks = "E l%l";
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko/shell#1",
	"__tests__/template.marko/content#0"
]]];
_shells({
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3,<em>static</em>",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko/shell#1": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#3"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";E l%;<main><p> </p><!></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<main><p>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", $global$1.promise, (v) => {
			const $scope3_id = _scope_id();
			_html("<em>static</em>");
		}, 1);
		_fill_global_subscribe("__tests__/template.marko/global/$global_promise#2", $scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<s>caught</s>");
	}, 0, "__tests__/template.marko/content#0", "__tests__/template.marko/shell#1");
	_html("</main>");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
