// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 !__tests__/template.marko/effect#0; b%;<button>toggle</button><!><!>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko/shell#3",
		"__tests__/template.marko/content#1"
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
				let open = true;
				_html(`<button>toggle</button>${_el_mark($scope2_id, "#button/0")}`);
				_if(() => {
					if (open) {
						const $scope4_id = _scope_id();
						_html(`<p>${_escape(boom("body"))}</p>`);
						_scope($scope4_id, {}, "__tests__/template.marko", "8:6");
						return 0;
					}
				}, $scope2_id, "#text/1", 1, 1, 0, 0, 1);
				_script($scope2_id, "__tests__/template.marko/effect#0");
				_patch_let($scope2_id, "__tests__/template.marko/fill/open#4", open);
				_scope($scope2_id, { open }, "__tests__/template.marko", "5:4", { open: "6:10" });
			}, void 0, (err) => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "#text/0", err.message, 1, 4, 0)}</b>`);
				_scope($scope3_id, {}, "__tests__/template.marko", "9:6");
			}, 0, "__tests__/template.marko/content#1", "__tests__/template.marko/shell#3");
			_write_if($scope0_reason, 0) && _scope($scope1_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
