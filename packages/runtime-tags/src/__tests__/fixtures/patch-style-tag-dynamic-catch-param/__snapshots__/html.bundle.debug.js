// v:template.marko.css
var v_template_marko_default = "\n        .caught { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19tag-19dynamic-19catch-19param-1btemplate-1amarko_0); }\n      ";

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content PatchStyleShell:=#style/0",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content; ; ",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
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
				_html(_text_mark($scope2_id, "#text/0", (() => {
					throw new Error("red");
				})(), 0, 0, 0));
				_scope($scope2_id, {}, "__tests__/template.marko", "2:4");
			}, void 0, (err) => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_html(`${_style_html(`${_escape_style_value(err.message, $scope3_id, "#style/0", "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19tag-19dynamic-19catch-19param-1btemplate-1amarko_0", 4, 0)};`)}${_el_mark($scope3_id, "#style/0")}<div class=caught></div>`);
				_scope($scope3_id, {}, "__tests__/template.marko", "4:6");
			}, 0, "__tests__/template.marko_3*content", "__tests__/template.marko_2*content");
			_write_if($scope0_reason, 0) && _scope($scope1_id, {}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
