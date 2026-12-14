// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content !__tests__/template.marko_4,<p>placeholder</p>",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content !__tests__/template.marko_2,<p>caught</p>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"__tests__/template.marko_3*content"
	], [
		"PatchTryBody:#text/1",
		"__tests__/template.marko_4*content",
		"",
		"__tests__/template.marko_5*content"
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
				_script($scope2_id, "__tests__/template.marko_2", 0);
			}, void 0, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html("failed");
			}, 0, "__tests__/template.marko_3*content", "__tests__/template.marko_2*content");
			_try($scope1_id, "#text/1", () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html("<p>placeholder</p>");
				_script($scope4_id, "__tests__/template.marko_4", 0);
			}, () => {
				_scope_reason();
				const $scope5_id = _scope_id();
				_html("loading");
			}, void 0, "__tests__/template.marko_5*content");
			_write_if($scope0_reason, 0) && _scope($scope1_id, {}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
