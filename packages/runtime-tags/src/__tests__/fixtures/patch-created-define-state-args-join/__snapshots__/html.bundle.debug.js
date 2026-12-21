// template.marko
const $Label_content__walks = "D l";
const $Label_content__template = "<em> </em>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#4": `__tests__/template.marko/shell#4 !__tests__/template.marko/effect#0;${/*@__PURE__*/ ((_w0) => ` D /&l/${_w0}&`)($Label_content__walks)};${/*@__PURE__*/ ((_w0) => `<button class=q> </button>${_w0}`)($Label_content__template)}`,
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7,<p>ok</p>"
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
				_script($scope3_id, "__tests__/template.marko/effect/a+b#2", 0);
				_scope($scope3_id, {
					a,
					b
				}, "__tests__/template.marko", "5:4", {
					a: "5:17",
					b: "5:20"
				});
			}, $scope1_id) };
			_set_scope_reason(42);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/2", 0);
			Box.content({
				a: q,
				b: r
			});
			_patch_child_end();
			const Label = { content: _content("__tests__/template.marko/content#3", ({ a, b }) => {
				const $scope4_id = _scope_id();
				const $scope4_reason = _scope_reason();
				_html(`<em>${_text_mark($scope4_id, "#text/0", a + b, _write_guard($scope4_reason, 0), $scope4_reason, 0)}</em>`);
				_scope($scope4_id, {
					a: _write_if($scope4_reason, 2) && a,
					b: _write_if($scope4_reason, 1) && b
				}, "__tests__/template.marko", "12:4", {
					a: "12:19",
					b: "12:22"
				});
			}, $scope1_id) };
			_set_scope_reason(42);
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/3", 1);
			Label.content({
				a: q,
				b: r
			});
			_patch_child_end();
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_patch_let($scope1_id, "__tests__/template.marko/fill/q#5", q);
			_patch_let($scope1_id, "__tests__/template.marko/fill/r#6", r);
			_scope($scope1_id, {
				q,
				"#childScope/2": _existing_scope($childScope),
				"#childScope/3": _existing_scope($childScope2)
			}, "__tests__/template.marko", "1:2", { q: "2:8" });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<p>ok</p>");
			_write_if($scope0_reason, 0) && _scope($scope2_id, {}, "__tests__/template.marko", "17:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#4", "__tests__/template.marko/shell#7"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
