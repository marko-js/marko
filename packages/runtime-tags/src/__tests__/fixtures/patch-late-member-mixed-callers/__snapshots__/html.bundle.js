// tags/panel.marko
const $template = "<button class=o>o</button><!><!>";
const $walks = " b%c";
const $setup$1 = [[[
	"Tb",
	"b8",
	"",
	"b3"
]], ["b4"]];
_shells({
	b7: "b7 b1;b%;<!><!><!>",
	b8: [[[["Pa", "b7"]]], ";b%;<!><!><!>"],
	b: [$setup$1, "; b%;<button class=o>o</button><!><!>"]
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_b = _write_guard($scope0_reason, 1), $wi__input_b = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_b__closures = /* @__PURE__ */ new Set();
	const $open__closures = /* @__PURE__ */ new Set();
	const $input_outer__closures = /* @__PURE__ */ new Set();
	let open = true;
	_html(`<button class=o>o</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.outer, (v) => {
			const $scope2_id = _scope_id();
			_if(() => {
				{
					const $scope3_id = _scope_id();
					_html(`<span>${_text_mark($scope3_id, "a", input.b, $wg__input_b)}</span>`);
					_client_guard($scope0_reason, 1) && _patch_render($scope3_id, "b0");
					_subscribe($wi__input_b && $input_b__closures, _scope($scope3_id, {}), "b0", $wg__input_b);
					return 0;
				}
			}, $scope2_id, "a", 1, 1, 0, 0, 1);
			_subscribe($open__closures, _scope($scope2_id, {}), "b1");
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b2", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_outer__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "b2", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "b3");
	_script($scope0_id, "b4");
	_patch_let($scope0_id, "b6", open);
	_scope($scope0_id, {
		f: input.b,
		g: open,
		i: $wi__input_b && $input_b__closures,
		j: $open__closures,
		h: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_outer__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.b, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "b5", "f");
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)($walks, $walks)};${((_w0, _w1) => `<button class=s>s</button>${_w0}${_w1}<!>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_outer = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let s = "s";
	_html(`<button class=s>s</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(8 | $uf__input_outer << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	panel_default({
		b: s,
		outer: input.outer
	});
	_patch_child_end();
	_set_scope_reason($uf__input_outer << 1 | _updates_from($scope0_reason, 1) << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1);
	panel_default({
		b: input.b,
		outer: input.outer
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", s);
	_scope($scope0_id, {
		h: s,
		b: _existing_scope($childScope),
		c: _existing_scope($childScope2)
	});
}, 1);
