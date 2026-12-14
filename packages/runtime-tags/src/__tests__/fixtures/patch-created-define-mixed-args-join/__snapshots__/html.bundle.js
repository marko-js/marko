// template.marko
const $Label_content__walks = "D l";
const $Label_content__template = "<em> </em>";
_shells({
	a: "a;b%;<!><!><!>",
	a9: `a9 !a5;${/*@__PURE__*/ ((_w0, _w1, _w2) => ` D /&/&/&l/${_w0}&/${_w1}&/${_w2}&`)($Label_content__walks, $Label_content__walks, $Label_content__walks)};${/*@__PURE__*/ ((_w0, _w1, _w2) => `<button class=q> </button>${_w0}${_w1}${_w2}`)($Label_content__template, $Label_content__template, $Label_content__template)}`,
	a10: "a10,<p>ok</p>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_error = _updates_from($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			let q = "q";
			let r = "r";
			_html(`<button class=q>${_text_mark($scope1_id, "b", q)}</button>${_el_mark($scope1_id, "a")}`);
			const Box = { content: _content("a0", ({ a, b }) => {
				const $scope3_id = _scope_id();
				const $scope3_reason = _scope_reason(), $fg__a = _filled_guard($scope3_reason, 1), $fg__b = _filled_guard($scope3_reason, 2), $cg__a = _client_guard($scope3_reason, 1), $cg__b = _client_guard($scope3_reason, 2);
				_script($scope3_id, "a1", 0, ($fg__a || $fg__b) && ($cg__a || $cg__b ? 2 : 1), (($fg__a ? " c" : "") + ($fg__b ? " d" : "")).slice(1), (!$cg__a || !$cg__b) && "a2", $scope3_reason, 0);
				_scope($scope3_id, {
					c: a,
					d: b
				}) || ($fg__a && _patch_write($scope3_id, "xc", a, !_server_guard($scope3_reason, 1)), $fg__b && _patch_write($scope3_id, "xd", b, !_server_guard($scope3_reason, 2)));
			}, $scope1_id) };
			_set_scope_reason(42);
			const $childScope = _peek_scope_id($scope1_id, "c", 0);
			Box.content({
				a: q,
				b: r
			});
			_patch_child_end();
			_set_scope_reason($uf__input_error << 1 | $uf__input_error << 3);
			const $childScope2 = _peek_scope_id($scope1_id, "d", 1);
			Box.content({
				a: input.error,
				b: "s"
			});
			_patch_child_end();
			_set_scope_reason(14 | $uf__input_error << 5);
			const $childScope3 = _peek_scope_id($scope1_id, "e", 2);
			Box.content({
				a: q,
				b: input.error
			});
			_patch_child_end();
			const Label = { content: _content("a3", ({ a, b }) => {
				const $scope4_id = _scope_id();
				const $scope4_reason = _scope_reason(), $ui__a__OR__b = _unfilled_if($scope4_reason, 0), $fg__a2 = _filled_guard($scope4_reason, 1), $fg__b2 = _filled_guard($scope4_reason, 2);
				_html(`<em>${_text_mark($scope4_id, "a", a + b, _write_guard($scope4_reason, 0), $scope4_reason, 0)}</em>`);
				(!_client_guard($scope4_reason, 1) || !_client_guard($scope4_reason, 2)) && _patch_render($scope4_id, "a4", (($fg__a2 ? " d" : "") + ($fg__b2 ? " e" : "")).slice(1), $scope4_reason, 0);
				_scope($scope4_id, {
					d: _write_if($scope4_reason, 2) && $ui__a__OR__b && a,
					e: _write_if($scope4_reason, 1) && $ui__a__OR__b && b
				}) || ($fg__a2 && _unfilled_if($scope4_reason, 2) && _patch_write($scope4_id, "xd", a, !_server_guard($scope4_reason, 1)), $fg__b2 && _unfilled_if($scope4_reason, 1) && _patch_write($scope4_id, "xe", b, !_server_guard($scope4_reason, 2)));
			}, $scope1_id) };
			_set_scope_reason(42);
			const $childScope4 = _peek_scope_id($scope1_id, "f", 3);
			Label.content({
				a: q,
				b: r
			});
			_patch_child_end();
			_set_scope_reason($uf__input_error << 1 | $uf__input_error << 3);
			const $childScope5 = _peek_scope_id($scope1_id, "g", 4);
			Label.content({
				a: input.error,
				b: "s"
			});
			_patch_child_end();
			_set_scope_reason(14 | $uf__input_error << 5);
			const $childScope6 = _peek_scope_id($scope1_id, "h", 5);
			Label.content({
				a: q,
				b: input.error
			});
			_patch_child_end();
			_script($scope1_id, "a5");
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a6");
			_patch_let($scope1_id, "a7", q);
			_patch_let($scope1_id, "a8", r);
			_scope($scope1_id, {
				i: q,
				_: $wi__input_error && _scope_with_id($scope0_id),
				c: _existing_scope($childScope),
				d: _existing_scope($childScope2),
				e: _existing_scope($childScope3),
				f: _existing_scope($childScope4),
				g: _existing_scope($childScope5),
				h: _existing_scope($childScope6)
			});
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<p>ok</p>");
			$wi__input_error && _scope($scope2_id, {});
			return 1;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a9", "a10"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
