// template.marko
const $Box_content__walks = " D l";
const $Box_content__template = "<button class=inc> </button>";
const $Label_content__walks = "D l";
const $Label_content__template = "<em> </em>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#5": `__tests__/template.marko/shell#5 !#childScope/2>__tests__/template.marko/effect#3 __tests__/template.marko/effect#0;${/*@__PURE__*/ ((_w0, _w1) => ` D l/${_w0}&/${_w1}&`)($Box_content__walks, $Label_content__walks)};${/*@__PURE__*/ ((_w0, _w1) => `<button class=q> </button>${_w0}${_w1}`)($Box_content__template, $Label_content__template)}`,
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7,<p>ok</p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			let q = "q";
			_html(`<button class=q>${_text_mark($scope1_id, "#text/1", q)}</button>${_el_mark($scope1_id, "#button/0")}`);
			const Box = { content: _content("__tests__/template.marko/content#1", ({ v }) => {
				const $scope3_id = _scope_id();
				const $scope3_reason = _scope_reason();
				let n = 0;
				_html(`<button class=inc>${_text_mark($scope3_id, "#text/1", n)}</button>${_el_mark($scope3_id, "#button/0")}`);
				_script($scope3_id, "__tests__/template.marko/effect/v+n#2");
				_script($scope3_id, "__tests__/template.marko/effect#3");
				_patch_let($scope3_id, "__tests__/template.marko/fill/n#8", n);
				_scope($scope3_id, {
					v,
					n
				}, "__tests__/template.marko", "4:4", {
					v: "4:17",
					n: "5:10"
				});
			}, $scope1_id) };
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/2", 0);
			Box.content({ v: q });
			_patch_child_end();
			const Label = { content: _content("__tests__/template.marko/content#4", ({ v }) => {
				const $scope4_id = _scope_id();
				const $scope4_reason = _scope_reason();
				let m = 1;
				_html(`<em>${_text_mark($scope4_id, "#text/0", v + m)}</em>`);
				_patch_let($scope4_id, "__tests__/template.marko/fill/m#9", m);
				_scope($scope4_id, {
					v,
					m: _write_if($scope4_reason, 0) && m
				}, "__tests__/template.marko", "13:4", {
					v: "13:19",
					m: "14:10"
				});
			}, $scope1_id) };
			_set_scope_reason(2);
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/3", 1);
			Label.content({ v: q });
			_patch_child_end();
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_patch_let($scope1_id, "__tests__/template.marko/fill/q#6", q);
			_scope($scope1_id, {
				q,
				"#childScope/2": _existing_scope($childScope),
				"#childScope/3": _existing_scope($childScope2)
			}, "__tests__/template.marko", "1:2", { q: "2:8" });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<p>ok</p>");
			_write_if($scope0_reason, 0) && _scope($scope2_id, {}, "__tests__/template.marko", "19:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#5", "__tests__/template.marko/shell#7"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
