// tags/child.marko
const $template = "<p> </p><!><button class=t>t</button>";
const $walks = "D l%b b";
const $setup = [[], ["b1"]];
_shells({ b: "b !b1;D l%b ;<p> </p><!><button class=t>t</button>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_b = _filled_guard($scope0_reason, 2), $fg__input_a = _filled_guard($scope0_reason, 1), $cg__input_b = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<p>${_text_mark($scope0_id, "a", input.a + input.b, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "a", input.b, _write_guard($scope0_reason, 2))}</i>`);
			$cg__input_b && _patch_render($scope1_id, "b0");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button class=t>t</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "b1");
	$fg__input_b && _patch_render($scope0_id, "b0", "g");
	(!_client_guard($scope0_reason, 1) || !$cg__input_b) && _patch_render($scope0_id, "b2", (($fg__input_a ? " f" : "") + ($fg__input_b ? " g" : "")).slice(1), $scope0_reason, 0);
	_patch_let($scope0_id, "b3", open);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && input.a,
		g: input.b,
		i: open
	}) || ($fg__input_a && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 1)), $fg__input_b && _patch_write($scope0_id, "xg", input.b, !_server_guard($scope0_reason, 2)));
});

// template.marko
_shells({
	a: "a !a2;b%b ;<!><!><button class=n>+</button>",
	a1: [[
		["a4"],
		[],
		["a>", $setup],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)($walks, $walks)};${/*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template, $template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_y = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = 0;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(34);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			child_default({
				a: "x",
				b: n
			});
			_patch_child_end();
			_set_scope_reason(38 | _updates_from($scope0_reason, 1) << 3);
			const $childScope2 = _peek_scope_id($scope1_id, "b", 1);
			child_default({
				a: input.y,
				b: n
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope),
				b: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	$fg__input_y && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0", "f");
	_patch_let($scope0_id, "a3", n);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.y,
		g: n
	}) || $fg__input_y && $ui__input_show && _patch_write($scope0_id, "xf", input.y, !_server_guard($scope0_reason, 1));
}, 1);
