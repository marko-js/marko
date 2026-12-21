// template.marko
const $template = "<main><h1> </h1><!></main>";
const $walks = "E l%l";
const $setup = [[]];
_shells({
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 !__tests__/template.marko/effect#0; D ;<button> </button>",
	"__tests__/template.marko": "__tests__/template.marko;E l%;<main><h1> </h1><!></main>",
	"__tests__/template.marko/shell#2": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko/shell#3",
		"",
		"__tests__/template.marko/content#1"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><h1>${_text_mark($scope0_id, "#text/0", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "#text/0", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				let open = false;
				_html(`<button>${_text_mark($scope2_id, "#text/1", open ? "close" : "open")}</button>${_el_mark($scope2_id, "#button/0")}`);
				_script($scope2_id, "__tests__/template.marko/effect#0");
				_patch_let($scope2_id, "__tests__/template.marko/fill/open#4", open);
				_scope($scope2_id, { open }, "__tests__/template.marko", "4:6", { open: "5:12" });
			}, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html("loading");
			}, void 0, "__tests__/template.marko/content#1");
			_write_if($scope0_reason, 1) && _scope($scope1_id, {}, "__tests__/template.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 1);
	_html("</main>");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
