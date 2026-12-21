// tags/card.marko
_shells({ b: "b !b0; b%;<button>toggle</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "b0");
	$fg__input_content && _patch_render($scope0_id, "b2", "e");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		e: input.content,
		f: open
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// tags/frame.marko
_shells({
	c0: "c0",
	c: "c;b%;<!><!><!>"
});
var frame_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__rest = _client_guard($scope0_reason, 5), $wg__rest__OR__input_wide = _write_guard($scope0_reason, 2), $cg__input_wide = _client_guard($scope0_reason, 6), $wi__input_inner__OR__rest__OR__input_wide = _write_if($scope0_reason, 3), $ui__rest__OR__input_wide = _unfilled_if($scope0_reason, 2), $ui__input_inner__OR__input_wide = _unfilled_if($scope0_reason, 1), $ui__input_inner__OR__rest = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $rest__closures = /* @__PURE__ */ new Set();
	const $input_wide__closures = /* @__PURE__ */ new Set();
	const { inner, ...rest } = input;
	_dynamic_tag($scope0_id, "a", inner, {}, 10, _content_resume("c0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 2) ? 0 : rest.wide ? "p" : "div", rest, 1, 0, 0, $wg__rest__OR__input_wide, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope1_id, "c1");
		_unfilled_if($scope0_reason, 6) && _patch_subscribe($scope1_id, "c2");
		_patch_render($scope1_id, "c5", ((_filled_guard($scope0_reason, 5) ? " ^e" : "") + (_filled_guard($scope0_reason, 6) ? " ^f" : "")).slice(1), $scope0_reason, 2);
		$wi__input_inner__OR__rest__OR__input_wide && _subscribe(_unfilled_if($scope0_reason, 6) && $input_wide__closures, _subscribe(_unfilled_if($scope0_reason, 5) && $rest__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__rest && "c1", $wg__rest__OR__input_wide), $cg__input_wide && "c2", $wg__rest__OR__input_wide);
		$wg__rest__OR__input_wide || $wi__input_inner__OR__rest__OR__input_wide && _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 5) && _patch_write($scope0_id, "xe", rest) && _patch_subscribers($scope0_id, "c3", "e"), _filled_guard($scope0_reason, 6) && _patch_write($scope0_id, "xf", input.wide) && _patch_subscribers($scope0_id, "c4", "f")), {
		f: input.wide,
		e: rest
	})]), 0, _write_guard($scope0_reason, 4), $scope0_reason, 4);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_inner__OR__input_wide || $ui__rest__OR__input_wide) && rest,
		f: _write_if($scope0_reason, 0) && ($ui__input_inner__OR__rest || $ui__rest__OR__input_wide) && input.wide,
		g: _write_if($scope0_reason, 5) && $rest__closures,
		h: _write_if($scope0_reason, 6) && $input_wide__closures
	}) || (_filled_guard($scope0_reason, 5) && $ui__input_inner__OR__input_wide && _patch_write($scope0_id, "xe", rest, !_server_guard($scope0_reason, 5)) && _patch_subscribers($scope0_id, "c3", "e"), _filled_guard($scope0_reason, 6) && $ui__input_inner__OR__rest && _patch_write($scope0_id, "xf", input.wide, !_server_guard($scope0_reason, 6)) && _patch_subscribers($scope0_id, "c4", "f"));
});

// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	d0: "d0;D ;<b> </b>",
	d: "d;b%;<!><!><!>"
});
var wrap_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $ui__input_as__OR__input_inner = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 3), $fg__input_inner = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const Note = { content: _content_resume("d0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 2)}</b>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "d1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_note && "d1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.note) && _patch_subscribers($scope0_id, "d3", "d"), { d: input.note })]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.as, {
		inner: input.inner,
		content: Note
	}, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 3);
	$ui__input_as__OR__input_inner && _patch_write($scope0_id, "wg", Note, 1);
	_patch_render($scope0_id, "d2", (($fg__input_as ? " e" : "") + ($fg__input_inner ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 0) && ($ui__input_as__OR__input_inner || _unfilled_if($scope0_reason, 2)) && input.note,
		e: _write_if($scope0_reason, 4) && $ui__input_as__OR__input_inner && input.as,
		f: _write_if($scope0_reason, 3) && $ui__input_as__OR__input_inner && input.inner,
		g: $ui__input_as__OR__input_inner && Note,
		i: _write_if($scope0_reason, 2) && $input_note__closures
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_as__OR__input_inner && _patch_write($scope0_id, "xd", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "d3", "d"), $fg__input_as && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "xe", input.as, !_server_guard($scope0_reason, 3)), $fg__input_inner && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xf", input.inner, !_server_guard($scope0_reason, 4)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_note = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_note << 3 | $uf__input_note << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		as: frame_default,
		inner: card_default,
		note: input.note
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
