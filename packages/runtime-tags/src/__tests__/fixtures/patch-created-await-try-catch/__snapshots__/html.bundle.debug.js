// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
let renders = 0;
function load() {
	renders++;
	return renders === 2 || renders === 3 ? rejectAfter(new Error("boom")) : resolveAfter("done");
}
const $setup = [[]];
_shells({
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content;D ;<span> </span>",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content",
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_5*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"__tests__/template.marko_4*content",
		"__tests__/template.marko_3*content"
	]]], ";b%;<!><!><!>"]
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
				_await($scope2_id, "#text/0", load(), (value) => {
					const $scope5_id = _scope_id();
					_html(`<span>${_text_mark($scope5_id, "#text/0", value, 0, 0, 0)}</span>`);
					_scope($scope5_id, {}, "__tests__/template.marko", "11:6");
				}, 1, 0, 0, 0, 0, 0);
			}, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html("<em>loading</em>");
			}, (err) => {
				const $scope4_reason = _scope_reason();
				const $scope4_id = _scope_id();
				_html(`<b>${_text_mark($scope4_id, "#text/0", err.message, 1, 4, 0)}</b>`);
				_scope($scope4_id, {}, "__tests__/template.marko", "15:6");
			}, "__tests__/template.marko_3*content", "__tests__/template.marko_4*content", "__tests__/template.marko_2*content");
			_write_if($scope0_reason, 0) && _scope($scope1_id, {}, "__tests__/template.marko", "9:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
