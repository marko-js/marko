// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 !__tests__/template.marko/effect#0; D /&;<button class=q> </button>",
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6,<p>ok</p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			let q = "q";
			let r = "r";
			_html(`<button class=q>${_text_mark($scope1_id, "#text/1", q)}</button>${_el_mark($scope1_id, "#button/0")}`);
			const Box = { content: _content("__tests__/template.marko/content#1", ({ a, b }) => {
				const $scope3_id = _scope_id();
				const $scope3_reason = _scope_reason();
				const c = a + b;
				_script($scope3_id, "__tests__/template.marko/effect/c#2", 0);
				_scope($scope3_id, {
					a: _write_if($scope3_reason, 2) && a,
					b: _write_if($scope3_reason, 1) && b,
					c
				}, "__tests__/template.marko", "5:4", {
					a: "5:17",
					b: "5:20",
					c: "6:12"
				});
			}, $scope1_id) };
			_set_scope_reason(42);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/2", 0);
			Box.content({
				a: q,
				b: r
			});
			_patch_child_end();
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_patch_let($scope1_id, "__tests__/template.marko/fill/q#4", q);
			_patch_let($scope1_id, "__tests__/template.marko/fill/r#5", r);
			_scope($scope1_id, {
				q,
				"#childScope/2": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2", { q: "2:8" });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<p>ok</p>");
			_write_if($scope0_reason, 0) && _scope($scope2_id, {}, "__tests__/template.marko", "14:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#3", "__tests__/template.marko/shell#6"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
