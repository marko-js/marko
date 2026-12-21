// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6 !__tests__/template.marko/effect#2,<p>placeholder</p>",
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5 !__tests__/template.marko/effect#0,<p>caught</p>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#4": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko/shell#5",
		"__tests__/template.marko/content#1"
	], [
		"PatchTryBody:#text/1",
		"__tests__/template.marko/shell#6",
		"",
		"__tests__/template.marko/content#3"
	]]], ";b%b%;<!><!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "#text/0", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html("<p>caught</p>");
				_script($scope2_id, "__tests__/template.marko/effect#0", 0);
			}, void 0, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html("failed");
			}, 0, "__tests__/template.marko/content#1", "__tests__/template.marko/shell#5");
			_try($scope1_id, "#text/1", () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html("<p>placeholder</p>");
				_script($scope4_id, "__tests__/template.marko/effect#2", 0);
			}, () => {
				_scope_reason();
				const $scope5_id = _scope_id();
				_html("loading");
			}, void 0, "__tests__/template.marko/content#3");
			_write_if($scope0_reason, 0) && _scope($scope1_id, {}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#4"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
