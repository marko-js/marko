// tags/panel.marko
const $Row_content__walks = "b%c";
const $Row_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button class=t>t</button>`)($Row_content__template, $Row_content__template);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($Row_content__walks, $Row_content__walks);
const $setup$1 = [["a>", "b>"], ["b5"]];
_shells({
	b: `b a> b>!b5;${((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($Row_content__walks, $Row_content__walks)};${((_w0, _w1) => `<!>${_w0}${_w1}<button class=t>t</button>`)($Row_content__template, $Row_content__template)}`,
	b3: "b3;D ;<p> </p>"
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 1), $wg__input_a__OR__input_b = _write_guard($scope0_reason, 0), $cg__input_b = _client_guard($scope0_reason, 2), $wi__input_a__OR__input_b = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = /* @__PURE__ */ new Set();
	const $input_b__closures = /* @__PURE__ */ new Set();
	const Row = { content: _content("b4", ({ show }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wi__show = _write_if($scope1_reason, 0);
		_if(() => {
			if (show) {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "a", input.a + input.b, $wg__input_a__OR__input_b, $scope0_reason, 0)}</p>`);
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b0");
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b1");
				_patch_render($scope2_id, "b2", ((_filled_guard($scope0_reason, 1) ? " ^^f" : "") + (_filled_guard($scope0_reason, 2) ? " ^^g" : "")).slice(1), $scope0_reason, 0);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_b__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_a__closures, _scope($scope2_id, { _: ($wi__input_a__OR__input_b || $wi__show) && _scope_with_id($scope1_id) }), $cg__input_a && "b0", $wg__input_a__OR__input_b), $cg__input_b && "b1", $wg__input_a__OR__input_b);
				$wg__input_a__OR__input_b || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, _write_guard($scope1_reason, 0), 1, 0, 0, ["b3"], $scope1_reason, 0);
		($wi__input_a__OR__input_b || $wi__show) && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, $scope0_id) };
	let t = true;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Row.content({ show: t });
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 3) << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	Row.content({ show: input.show });
	_patch_child_end();
	_html(`<button class=t>t</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "b5");
	_patch_let($scope0_id, "b8", t);
	_scope($scope0_id, {
		f: input.a,
		g: input.b,
		i: t,
		j: _write_if($scope0_reason, 1) && $input_a__closures,
		k: _write_if($scope0_reason, 2) && $input_b__closures,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "b6", "f"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.b, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "b7", "g"));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($walks, $walks)};${((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_a = _updates_from($scope0_reason, 1), $uf__input_show = _updates_from($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let n = "k";
	_set_scope_reason(38 | ($uf__input_a << 3 | $uf__input_show << 7));
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	panel_default({
		a: input.a,
		b: n,
		show: input.show
	});
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | $uf__input_a << 3 | _updates_from($scope0_reason, 3) << 5 | $uf__input_show << 7);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	panel_default({
		a: input.a,
		b: input.b,
		show: input.show
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", n);
	_scope($scope0_id, {
		i: n,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	});
}, 1);
