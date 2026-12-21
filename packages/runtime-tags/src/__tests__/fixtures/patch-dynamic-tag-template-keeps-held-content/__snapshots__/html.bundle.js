// tags/keep.marko
_shells({ b: "b !b0; b%;<button>toggle</button><!><!>" });
var keep_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	_write_guard($scope0_reason, 1);
	_write_guard($scope0_reason, 2);
	_write_guard($scope0_reason, 3);
	_write_guard($scope0_reason, 4);
	_write_guard($scope0_reason, 5);
	_write_guard($scope0_reason, 6);
	const $fg__input_list = _filled_guard($scope0_reason, 1), $fg__input_map = _filled_guard($scope0_reason, 2), $fg__input_set = _filled_guard($scope0_reason, 3), $fg__input_bare = _filled_guard($scope0_reason, 4), $fg__input_got = _filled_guard($scope0_reason, 5), $fg__input_item = _filled_guard($scope0_reason, 6);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "b0");
	$fg__input_list && _patch_render($scope0_id, "b2", "e");
	$fg__input_map && _patch_render($scope0_id, "b3", "f");
	$fg__input_set && _patch_render($scope0_id, "b4", "g");
	$fg__input_bare && _patch_render($scope0_id, "b5", "h");
	$fg__input_got && _patch_render($scope0_id, "b6", "i");
	$fg__input_item && _patch_render($scope0_id, "b7", "j");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		e: input.list,
		f: input.map,
		g: input.set,
		h: input.bare,
		i: input.got,
		j: input.item,
		k: open
	}) || ($fg__input_list && _patch_write($scope0_id, "xe", input.list, !_server_guard($scope0_reason, 1)), $fg__input_map && _patch_write($scope0_id, "xf", input.map, !_server_guard($scope0_reason, 2)), $fg__input_set && _patch_write($scope0_id, "xg", input.set, !_server_guard($scope0_reason, 3)), $fg__input_bare && _patch_write($scope0_id, "xh", input.bare, !_server_guard($scope0_reason, 4)), $fg__input_got && _patch_write($scope0_id, "xi", input.got, !_server_guard($scope0_reason, 5)), $fg__input_item && _patch_write($scope0_id, "xj", input.item, !_server_guard($scope0_reason, 6)));
});

// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	c14: "c14;D ;<b> </b>",
	c12: "c12;D ;<b> </b>",
	c10: "c10;D ;<b> </b>",
	c8: "c8;D ;<b> </b>",
	c6: "c6;D ;<b> </b>",
	c4: "c4;D ;<b> </b>",
	c2: "c2;D ;<b> </b>",
	c0: "c0;D ;<b> </b>",
	c: "c;b%;<!><!><!>"
});
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_listed = _client_guard($scope0_reason, 9), $wg__input_listed = _write_guard($scope0_reason, 9), $cg__input_mapped = _client_guard($scope0_reason, 10), $wg__input_mapped = _write_guard($scope0_reason, 10), $cg__input_key = _client_guard($scope0_reason, 11), $wg__input_key = _write_guard($scope0_reason, 11), $cg__input_unique = _client_guard($scope0_reason, 12), $wg__input_unique = _write_guard($scope0_reason, 12), $cg__input_bare = _client_guard($scope0_reason, 13), $wg__input_bare = _write_guard($scope0_reason, 13), $cg__input_got = _client_guard($scope0_reason, 14), $wg__input_got = _write_guard($scope0_reason, 14), $cg__input_first = _client_guard($scope0_reason, 16), $wg__input_first = _write_guard($scope0_reason, 16), $cg__input_second = _client_guard($scope0_reason, 17), $wg__input_second = _write_guard($scope0_reason, 17), $ui__input_as = _unfilled_if($scope0_reason, 15), $wi__input_as = _write_if($scope0_reason, 15);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_listed__closures = /* @__PURE__ */ new Set();
	const $input_mapped__closures = /* @__PURE__ */ new Set();
	const $input_key__closures = /* @__PURE__ */ new Set();
	const $input_unique__closures = /* @__PURE__ */ new Set();
	const $input_bare__closures = /* @__PURE__ */ new Set();
	const $input_got__closures = /* @__PURE__ */ new Set();
	const $input_first__closures = /* @__PURE__ */ new Set();
	const $input_second__closures = /* @__PURE__ */ new Set();
	const Listed = { content: _content_resume("c0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.listed, $wg__input_listed, $scope0_reason, 9)}</b>`);
		_unfilled_if($scope0_reason, 9) && _patch_subscribe($scope1_id, "c1", $cg__input_listed);
		_subscribe(_unfilled_if($scope0_reason, 9) && $input_listed__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_listed && "c1", $wg__input_listed);
		$wg__input_listed || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 9) && _patch_write($scope0_id, "xd", input.listed) && _patch_subscribers($scope0_id, "c17", "d"), { d: input.listed })]) };
	const Mapped = { content: _content_resume("c2", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope2_id, "a", input.mapped, $wg__input_mapped, $scope0_reason, 10)}</b>`);
		_unfilled_if($scope0_reason, 10) && _patch_subscribe($scope2_id, "c3", $cg__input_mapped);
		_subscribe(_unfilled_if($scope0_reason, 10) && $input_mapped__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_mapped && "c3", $wg__input_mapped);
		$wg__input_mapped || _resume_branch($scope2_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 10) && _patch_write($scope0_id, "xe", input.mapped) && _patch_subscribers($scope0_id, "c18", "e"), { e: input.mapped })]) };
	const Key = { content: _content_resume("c4", () => {
		const $scope3_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope3_id, "a", input.key, $wg__input_key, $scope0_reason, 11)}</b>`);
		_unfilled_if($scope0_reason, 11) && _patch_subscribe($scope3_id, "c5", $cg__input_key);
		_subscribe(_unfilled_if($scope0_reason, 11) && $input_key__closures, _scope($scope3_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }), $cg__input_key && "c5", $wg__input_key);
		$wg__input_key || _resume_branch($scope3_id);
	}, $scope0_id, ($scope3) => [$scope3 && ($scope0_page || _filled_guard($scope0_reason, 11) && _patch_write($scope0_id, "xf", input.key) && _patch_subscribers($scope0_id, "c19", "f"), { f: input.key })]) };
	const Unique = { content: _content_resume("c6", () => {
		const $scope4_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope4_id, "a", input.unique, $wg__input_unique, $scope0_reason, 12)}</b>`);
		_unfilled_if($scope0_reason, 12) && _patch_subscribe($scope4_id, "c7", $cg__input_unique);
		_subscribe(_unfilled_if($scope0_reason, 12) && $input_unique__closures, _scope($scope4_id, { _: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id) }), $cg__input_unique && "c7", $wg__input_unique);
		$wg__input_unique || _resume_branch($scope4_id);
	}, $scope0_id, ($scope4) => [$scope4 && ($scope0_page || _filled_guard($scope0_reason, 12) && _patch_write($scope0_id, "xg", input.unique) && _patch_subscribers($scope0_id, "c20", "g"), { g: input.unique })]) };
	const Bare = { content: _content_resume("c8", () => {
		const $scope5_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope5_id, "a", input.bare, $wg__input_bare, $scope0_reason, 13)}</b>`);
		_unfilled_if($scope0_reason, 13) && _patch_subscribe($scope5_id, "c9", $cg__input_bare);
		_subscribe(_unfilled_if($scope0_reason, 13) && $input_bare__closures, _scope($scope5_id, { _: _write_if($scope0_reason, 4) && _scope_with_id($scope0_id) }), $cg__input_bare && "c9", $wg__input_bare);
		$wg__input_bare || _resume_branch($scope5_id);
	}, $scope0_id, ($scope5) => [$scope5 && ($scope0_page || _filled_guard($scope0_reason, 13) && _patch_write($scope0_id, "xh", input.bare) && _patch_subscribers($scope0_id, "c21", "h"), { h: input.bare })]) };
	const Got = { content: _content_resume("c10", () => {
		const $scope6_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope6_id, "a", input.got, $wg__input_got, $scope0_reason, 14)}</b>`);
		_unfilled_if($scope0_reason, 14) && _patch_subscribe($scope6_id, "c11", $cg__input_got);
		_subscribe(_unfilled_if($scope0_reason, 14) && $input_got__closures, _scope($scope6_id, { _: _write_if($scope0_reason, 5) && _scope_with_id($scope0_id) }), $cg__input_got && "c11", $wg__input_got);
		$wg__input_got || _resume_branch($scope6_id);
	}, $scope0_id, ($scope6) => [$scope6 && ($scope0_page || _filled_guard($scope0_reason, 14) && _patch_write($scope0_id, "xi", input.got) && _patch_subscribers($scope0_id, "c22", "i"), { i: input.got })]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 15) ? 0 : input.as, {
		list: [Listed],
		map: /* @__PURE__ */ new Map([[Key, Mapped]]),
		set: /* @__PURE__ */ new Set([Unique]),
		bare: Object.assign(Object.create(null), { body: Bare }),
		got: { get body() {
			return Got;
		} },
		item: attrTags(attrTag({ content: _content_resume("c12", () => {
			_scope_reason();
			const $scope7_id = _scope_id();
			_html(`<b>${_text_mark($scope7_id, "a", input.first, $wg__input_first, $scope0_reason, 16)}</b>`);
			_unfilled_if($scope0_reason, 16) && _patch_subscribe($scope7_id, "c13", $cg__input_first);
			_subscribe(_unfilled_if($scope0_reason, 16) && $input_first__closures, _scope($scope7_id, { _: _write_if($scope0_reason, 6) && _scope_with_id($scope0_id) }), $cg__input_first && "c13", $wg__input_first);
			$wg__input_first || _resume_branch($scope7_id);
		}, $scope0_id, ($scope7) => [$scope7 && ($scope0_page || _filled_guard($scope0_reason, 16) && _patch_write($scope0_id, "xk", input.first) && _patch_subscribers($scope0_id, "c23", "k"), { k: input.first })]) }), { content: _content_resume("c14", () => {
			_scope_reason();
			const $scope8_id = _scope_id();
			_html(`<b>${_text_mark($scope8_id, "a", input.second, $wg__input_second, $scope0_reason, 17)}</b>`);
			_unfilled_if($scope0_reason, 17) && _patch_subscribe($scope8_id, "c15", $cg__input_second);
			_subscribe(_unfilled_if($scope0_reason, 17) && $input_second__closures, _scope($scope8_id, { _: _write_if($scope0_reason, 7) && _scope_with_id($scope0_id) }), $cg__input_second && "c15", $wg__input_second);
			$wg__input_second || _resume_branch($scope8_id);
		}, $scope0_id, ($scope8) => [$scope8 && ($scope0_page || _filled_guard($scope0_reason, 17) && _patch_write($scope0_id, "xl", input.second) && _patch_subscribers($scope0_id, "c24", "l"), { l: input.second })]) })
	}, 1, 0, 0, _write_guard($scope0_reason, 15), $scope0_reason, 15);
	$ui__input_as && _patch_write($scope0_id, "wm", Listed, 1);
	$ui__input_as && _patch_write($scope0_id, "wn", Mapped, 1);
	$ui__input_as && _patch_write($scope0_id, "wo", Key, 1);
	$ui__input_as && _patch_write($scope0_id, "wp", Unique, 1);
	$ui__input_as && _patch_write($scope0_id, "wq", Bare, 1);
	$ui__input_as && _patch_write($scope0_id, "wr", Got, 1);
	_client_guard($scope0_reason, 15) && _patch_render($scope0_id, "c16");
	_scope($scope0_id, {
		d: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 9)) && input.listed,
		e: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 10)) && input.mapped,
		f: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 11)) && input.key,
		g: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 12)) && input.unique,
		h: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 13)) && input.bare,
		i: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 14)) && input.got,
		k: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 16)) && input.first,
		l: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 17)) && input.second,
		m: $ui__input_as && Listed,
		n: $ui__input_as && Mapped,
		o: $ui__input_as && Key,
		p: $ui__input_as && Unique,
		q: $ui__input_as && Bare,
		r: $ui__input_as && Got,
		t: _write_if($scope0_reason, 9) && $input_listed__closures,
		u: _write_if($scope0_reason, 10) && $input_mapped__closures,
		v: _write_if($scope0_reason, 11) && $input_key__closures,
		w: _write_if($scope0_reason, 12) && $input_unique__closures,
		x: _write_if($scope0_reason, 13) && $input_bare__closures,
		y: _write_if($scope0_reason, 14) && $input_got__closures,
		z: _write_if($scope0_reason, 16) && $input_first__closures,
		a0: _write_if($scope0_reason, 17) && $input_second__closures
	}) || (_filled_guard($scope0_reason, 9) && $ui__input_as && _patch_write($scope0_id, "xd", input.listed, !_server_guard($scope0_reason, 9)) && _patch_subscribers($scope0_id, "c17", "d"), _filled_guard($scope0_reason, 10) && $ui__input_as && _patch_write($scope0_id, "xe", input.mapped, !_server_guard($scope0_reason, 10)) && _patch_subscribers($scope0_id, "c18", "e"), _filled_guard($scope0_reason, 11) && $ui__input_as && _patch_write($scope0_id, "xf", input.key, !_server_guard($scope0_reason, 11)) && _patch_subscribers($scope0_id, "c19", "f"), _filled_guard($scope0_reason, 12) && $ui__input_as && _patch_write($scope0_id, "xg", input.unique, !_server_guard($scope0_reason, 12)) && _patch_subscribers($scope0_id, "c20", "g"), _filled_guard($scope0_reason, 13) && $ui__input_as && _patch_write($scope0_id, "xh", input.bare, !_server_guard($scope0_reason, 13)) && _patch_subscribers($scope0_id, "c21", "h"), _filled_guard($scope0_reason, 14) && $ui__input_as && _patch_write($scope0_id, "xi", input.got, !_server_guard($scope0_reason, 14)) && _patch_subscribers($scope0_id, "c22", "i"), _filled_guard($scope0_reason, 16) && $ui__input_as && _patch_write($scope0_id, "xk", input.first, !_server_guard($scope0_reason, 16)) && _patch_subscribers($scope0_id, "c23", "k"), _filled_guard($scope0_reason, 17) && $ui__input_as && _patch_write($scope0_id, "xl", input.second, !_server_guard($scope0_reason, 17)) && _patch_subscribers($scope0_id, "c24", "l"));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_listed = _updates_from($scope0_reason, 1), $uf__input_mapped = _updates_from($scope0_reason, 2), $uf__input_key = _updates_from($scope0_reason, 3), $uf__input_unique = _updates_from($scope0_reason, 4), $uf__input_bare = _updates_from($scope0_reason, 5), $uf__input_got = _updates_from($scope0_reason, 6), $uf__input_first = _updates_from($scope0_reason, 7), $uf__input_second = _updates_from($scope0_reason, 8);
	const $scope0_id = _scope_id();
	_set_scope_reason({
		0: $uf__input_listed,
		1: $uf__input_mapped,
		2: $uf__input_key,
		3: $uf__input_unique,
		4: $uf__input_bare,
		5: $uf__input_got,
		6: $uf__input_first,
		7: $uf__input_second,
		8: _updates_from($scope0_reason, 0),
		9: $uf__input_listed,
		10: $uf__input_mapped,
		11: $uf__input_key,
		12: $uf__input_unique,
		13: $uf__input_bare,
		14: $uf__input_got,
		16: $uf__input_first,
		17: $uf__input_second
	});
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		...input,
		as: keep_default
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
