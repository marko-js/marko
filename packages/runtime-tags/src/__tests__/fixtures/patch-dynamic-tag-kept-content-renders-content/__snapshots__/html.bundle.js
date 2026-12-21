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
	c0: "c0;b%;<!><!><!>",
	c: "c;b%;<!><!><!>"
});
var frame_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 2), $wg__input_content = _write_guard($scope0_reason, 2), $wi__input_inner__OR__input_content = _write_if($scope0_reason, 0), $ui__input_inner = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_content__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", input.inner, {}, 10, _content_resume("c0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_dynamic_tag($scope1_id, "a", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "c1", $cg__input_content);
		$wi__input_inner__OR__input_content && _subscribe(_unfilled_if($scope0_reason, 2) && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_content && "c1", $wg__input_content);
		$wg__input_content || $wi__input_inner__OR__input_content && _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.content) && _patch_subscribers($scope0_id, "c2", "e"), { e: input.content })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_inner || _unfilled_if($scope0_reason, 2)) && input.content,
		f: _write_if($scope0_reason, 2) && $input_content__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_inner && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "c2", "e");
});

// tags/plain.marko
_shells({ d: "d;D%;<div><!></div>" });
var plain_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	e0: "e0;D ;<b> </b>",
	e: "e;b%;<!><!><!>"
});
var wrap_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $ui__input_as__OR__input_inner = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 3), $fg__input_inner = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const Note = { content: _content_resume("e0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 2)}</b>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "e1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_note && "e1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.note) && _patch_subscribers($scope0_id, "e3", "d"), { d: input.note })]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.as, {
		inner: input.inner,
		content: Note
	}, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 3);
	$ui__input_as__OR__input_inner && _patch_write($scope0_id, "wg", Note, 1);
	_patch_render($scope0_id, "e2", (($fg__input_as ? " e" : "") + ($fg__input_inner ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 0) && ($ui__input_as__OR__input_inner || _unfilled_if($scope0_reason, 2)) && input.note,
		e: _write_if($scope0_reason, 4) && $ui__input_as__OR__input_inner && input.as,
		f: _write_if($scope0_reason, 3) && $ui__input_as__OR__input_inner && input.inner,
		g: $ui__input_as__OR__input_inner && Note,
		i: _write_if($scope0_reason, 2) && $input_note__closures
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_as__OR__input_inner && _patch_write($scope0_id, "xd", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "e3", "d"), $fg__input_as && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "xe", input.as, !_server_guard($scope0_reason, 3)), $fg__input_inner && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xf", input.inner, !_server_guard($scope0_reason, 4)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_framed = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_framed << 1 | _updates_from($scope0_reason, 0) << 3 | _updates_from($scope0_reason, 2) << 5 | $uf__input_framed << 7);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		as: input.framed ? frame_default : plain_default,
		inner: card_default,
		note: input.note
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
