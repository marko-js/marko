// template.marko
const $Label_content__walks = "D l";
const $Label_content__template = "<em> </em>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#4": `__tests__/template.marko/shell#4 !__tests__/template.marko/effect#0;${/*@__PURE__*/ ((_w0, _w1, _w2) => ` D /&/&/&l/${_w0}&/${_w1}&/${_w2}&`)($Label_content__walks, $Label_content__walks, $Label_content__walks)};${/*@__PURE__*/ ((_w0, _w1, _w2) => `<button class=q> </button>${_w0}${_w1}${_w2}`)($Label_content__template, $Label_content__template, $Label_content__template)}`,
	"__tests__/template.marko/shell#8": "__tests__/template.marko/shell#8,<p>ok</p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_error = _updates_from($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			let q = "q";
			let r = "r";
			_html(`<button class=q>${_text_mark($scope1_id, "#text/1", q)}</button>${_el_mark($scope1_id, "#button/0")}`);
			const Box = { content: _content("__tests__/template.marko/content#1", ({ a, b }) => {
				const $scope3_id = _scope_id();
				const $scope3_reason = _scope_reason(), $fg__a = _filled_guard($scope3_reason, 1), $fg__b = _filled_guard($scope3_reason, 2), $cg__a = _client_guard($scope3_reason, 1), $cg__b = _client_guard($scope3_reason, 2);
				_script($scope3_id, "__tests__/template.marko/effect/a+b#2", 0, ($fg__a || $fg__b) && ($cg__a || $cg__b ? 2 : 1), (($fg__a ? " a" : "") + ($fg__b ? " b" : "")).slice(1), (!$cg__a || !$cg__b) && "__tests__/template.marko/setup/a+b#9", $scope3_reason, 0);
				_scope($scope3_id, {
					a,
					b
				}, "__tests__/template.marko", "5:4", {
					a: "5:17",
					b: "5:20"
				}) || ($fg__a && _patch_write($scope3_id, "PatchMarkedWrite:a", a, !_server_guard($scope3_reason, 1)), $fg__b && _patch_write($scope3_id, "PatchMarkedWrite:b", b, !_server_guard($scope3_reason, 2)));
			}, $scope1_id) };
			_set_scope_reason(42);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/2", 0);
			Box.content({
				a: q,
				b: r
			});
			_patch_child_end();
			_set_scope_reason($uf__input_error << 1 | $uf__input_error << 3);
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/3", 1);
			Box.content({
				a: input.error,
				b: "s"
			});
			_patch_child_end();
			_set_scope_reason(14 | $uf__input_error << 5);
			const $childScope3 = _peek_scope_id($scope1_id, "#childScope/4", 2);
			Box.content({
				a: q,
				b: input.error
			});
			_patch_child_end();
			const Label = { content: _content("__tests__/template.marko/content#3", ({ a, b }) => {
				const $scope4_id = _scope_id();
				const $scope4_reason = _scope_reason(), $ui__a__OR__b = _unfilled_if($scope4_reason, 0), $fg__a2 = _filled_guard($scope4_reason, 1), $fg__b2 = _filled_guard($scope4_reason, 2);
				_html(`<em>${_text_mark($scope4_id, "#text/0", a + b, _write_guard($scope4_reason, 0), $scope4_reason, 0)}</em>`);
				(!_client_guard($scope4_reason, 1) || !_client_guard($scope4_reason, 2)) && _patch_render($scope4_id, "__tests__/template.marko/setup/a+b#10", (($fg__a2 ? " a" : "") + ($fg__b2 ? " b" : "")).slice(1), $scope4_reason, 0);
				_scope($scope4_id, {
					a: _write_if($scope4_reason, 2) && $ui__a__OR__b && a,
					b: _write_if($scope4_reason, 1) && $ui__a__OR__b && b
				}, "__tests__/template.marko", "14:4", {
					a: "14:19",
					b: "14:22"
				}) || ($fg__a2 && _unfilled_if($scope4_reason, 2) && _patch_write($scope4_id, "PatchMarkedWrite:a", a, !_server_guard($scope4_reason, 1)), $fg__b2 && _unfilled_if($scope4_reason, 1) && _patch_write($scope4_id, "PatchMarkedWrite:b", b, !_server_guard($scope4_reason, 2)));
			}, $scope1_id) };
			_set_scope_reason(42);
			const $childScope4 = _peek_scope_id($scope1_id, "#childScope/5", 3);
			Label.content({
				a: q,
				b: r
			});
			_patch_child_end();
			_set_scope_reason($uf__input_error << 1 | $uf__input_error << 3);
			const $childScope5 = _peek_scope_id($scope1_id, "#childScope/6", 4);
			Label.content({
				a: input.error,
				b: "s"
			});
			_patch_child_end();
			_set_scope_reason(14 | $uf__input_error << 5);
			const $childScope6 = _peek_scope_id($scope1_id, "#childScope/7", 5);
			Label.content({
				a: q,
				b: input.error
			});
			_patch_child_end();
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_error#7");
			_patch_let($scope1_id, "__tests__/template.marko/fill/q#5", q);
			_patch_let($scope1_id, "__tests__/template.marko/fill/r#6", r);
			_scope($scope1_id, {
				q,
				_: $wi__input_error && _scope_with_id($scope0_id),
				"#childScope/2": _existing_scope($childScope),
				"#childScope/3": _existing_scope($childScope2),
				"#childScope/4": _existing_scope($childScope3),
				"#childScope/5": _existing_scope($childScope4),
				"#childScope/6": _existing_scope($childScope5),
				"#childScope/7": _existing_scope($childScope6)
			}, "__tests__/template.marko", "1:2", { q: "2:8" });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<p>ok</p>");
			$wi__input_error && _scope($scope2_id, {}, "__tests__/template.marko", "21:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#4", "__tests__/template.marko/shell#8"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
