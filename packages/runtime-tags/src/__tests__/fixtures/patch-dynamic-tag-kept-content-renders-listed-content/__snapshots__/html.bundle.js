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
	c: "c;b%;<!><!><!>",
	c3: "c3;D%;<p><!></p>"
});
var frame_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 1), $ui__input_inner = _unfilled_if($scope0_reason, 2), $wi__input_content = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $parts__closures = /* @__PURE__ */ new Set();
	const parts = [input.content, input.content];
	_dynamic_tag($scope0_id, "a", input.inner, {}, 10, _content_resume("c0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_for_of(parts, (part) => {
			const $scope2_id = _scope_id();
			_html("<p>");
			_dynamic_tag($scope2_id, "a", _client_renders($scope0_reason, 1) ? 0 : part, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
			_html("</p>");
			$wi__input_content && _scope($scope2_id, {});
		}, 0, $scope1_id, "a", 1, 1, 1, 0, 0, "c3", $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "c1", $cg__input_content);
		_subscribe(_unfilled_if($scope0_reason, 1) && $parts__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_content && "c1");
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", parts) && _patch_subscribers($scope0_id, "c2", "f"), { f: parts })]), 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 2) && ($ui__input_inner || _unfilled_if($scope0_reason, 1)) && parts,
		g: $wi__input_content && $parts__closures
	}) || _filled_guard($scope0_reason, 1) && $ui__input_inner && _patch_write($scope0_id, "xf", parts, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "c2", "f");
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
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 4), $wg__input_note = _write_guard($scope0_reason, 4), $ui__input_as__OR__input_inner = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 2), $fg__input_inner = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", input.as, { inner: input.inner }, 1, _content_resume("e0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 4)}</b>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "e1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_note && "e1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xg", input.note) && _patch_subscribers($scope0_id, "e3", "g"), { g: input.note })]), 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 2);
	(!_client_guard($scope0_reason, 2) || !_client_guard($scope0_reason, 3)) && _patch_render($scope0_id, "e2", (($fg__input_as ? " d" : "") + ($fg__input_inner ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 3) && $ui__input_as__OR__input_inner && input.as,
		e: _write_if($scope0_reason, 2) && $ui__input_as__OR__input_inner && input.inner,
		g: _write_if($scope0_reason, 0) && ($ui__input_as__OR__input_inner || _unfilled_if($scope0_reason, 4)) && input.note,
		h: _write_if($scope0_reason, 4) && $input_note__closures
	}) || ($fg__input_as && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xd", input.as, !_server_guard($scope0_reason, 2)), $fg__input_inner && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.inner, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_as__OR__input_inner && _patch_write($scope0_id, "xg", input.note, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "e3", "g"));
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
	_set_scope_reason($uf__input_framed << 1 | _updates_from($scope0_reason, 0) << 3 | $uf__input_framed << 5 | _updates_from($scope0_reason, 2) << 9);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		as: input.framed ? frame_default : plain_default,
		inner: card_default,
		note: input.note
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
