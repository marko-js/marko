// tags/child.marko
const $template = "<!><!><section></section>";
const $walks = "b%b b";
const $setup$1 = [[]];
_shells({
	b2: "b2;D ;<em> </em>",
	b: "b;b%b ;<!><!><section></section>",
	b1: "b1;D ;<p> </p>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 5), $wg__input_a = _write_guard($scope0_reason, 5), $ui__input_a__OR__input_b = _unfilled_if($scope0_reason, 1), $ui__input_show__OR__input_b__OR__input_mode = _unfilled_if($scope0_reason, 3), $ui__input_show__OR__input_a = _unfilled_if($scope0_reason, 0), $ui__input_mode = _unfilled_if($scope0_reason, 7), $fg__input_a = _filled_guard($scope0_reason, 5), $fg__input_b = _filled_guard($scope0_reason, 6), $cg__input_show = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $input_a__closures = /* @__PURE__ */ new Set();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "a", input.a + input.b, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
			_patch_render($scope1_id, "b0", ((_filled_guard($scope0_reason, 5) ? " ^f" : "") + (_filled_guard($scope0_reason, 6) ? " ^g" : "")).slice(1), $scope0_reason, 1);
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["b1"], $scope0_reason, 4);
	const frag = { content: _content_resume("b2", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html(`<em>${_text_mark($scope2_id, "a", input.a, $wg__input_a, $scope0_reason, 5)}</em>`);
		_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope2_id, "b3", $cg__input_a);
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_a__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }), $cg__input_a && "b3", $wg__input_a);
		$wg__input_a || _resume_branch($scope2_id);
	}, $scope0_id) };
	_html("<section>");
	_attr_content("b", $scope0_id, input.mode ? frag.content : null, 0, 1, $scope0_reason, 7);
	_html(`</section>${_el_mark($scope0_id, "b", _write_guard($scope0_reason, 7))}`);
	$ui__input_mode && _patch_write($scope0_id, "wj", frag.content, 1);
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "b5", "f");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "b6", "g");
	_client_guard($scope0_reason, 7) && _patch_render($scope0_id, "b7");
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 3) && ($ui__input_show__OR__input_b__OR__input_mode || $ui__input_a__OR__input_b || _unfilled_if($scope0_reason, 5)) && input.a,
		g: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_a || $ui__input_a__OR__input_b) && input.b,
		j: $ui__input_mode && frag.content,
		l: _write_if($scope0_reason, 5) && $input_a__closures
	}) || ($fg__input_a && $ui__input_show__OR__input_b__OR__input_mode && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 5)) && _patch_subscribers($scope0_id, "b4", "f"), $fg__input_b && $ui__input_show__OR__input_a && _patch_write($scope0_id, "xg", input.b, !_server_guard($scope0_reason, 6)));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `b/${_w0}&/${_w1}& b b b`)($walks, $walks)};${((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button><button class=m>m</button><button class=s>s</button>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_a = _updates_from($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let n = "k";
	let s = true;
	let m = true;
	_set_scope_reason(41726 | $uf__input_a << 11);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	child_default({
		a: input.a,
		b: n,
		show: s,
		mode: m
	});
	_patch_child_end();
	_set_scope_reason(33248 | (_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 0) << 3 | _updates_from($scope0_reason, 4) << 9 | $uf__input_a << 11 | _updates_from($scope0_reason, 3) << 13));
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	child_default({
		a: input.a,
		b: input.b,
		show: input.show,
		mode: m
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "c")}<button class=m>m</button>${_el_mark($scope0_id, "d")}<button class=s>s</button>${_el_mark($scope0_id, "e")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", n);
	_patch_let($scope0_id, "a2", s);
	_patch_let($scope0_id, "a3", m);
	_scope($scope0_id, {
		k: n,
		l: s,
		m,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	});
}, 1);
