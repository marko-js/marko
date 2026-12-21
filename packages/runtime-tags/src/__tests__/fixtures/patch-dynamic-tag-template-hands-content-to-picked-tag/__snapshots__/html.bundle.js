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
_shells({ c: "c;D%;<section><!></section>" });
var frame_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_inner__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_inner = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "a", input.inner, { content: input.content }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	_html("</section>");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "c0", (($fg__input_inner ? " d" : "") + ($fg__input_content ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_inner__OR__input_content && input.inner,
		e: _write_if($scope0_reason, 1) && $ui__input_inner__OR__input_content && input.content
	}) || ($fg__input_inner && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.inner, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2)));
});

// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	d0: "d0;D%c%;<b><!>: <!></b>",
	d: "d;b%;<!><!><!>"
});
var wrap_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 4), $wg__input_label = _write_guard($scope0_reason, 4), $wg__input_note = _write_guard($scope0_reason, 5), $cg__input_note = _client_guard($scope0_reason, 5), $ui__input_as__OR__input_inner = _unfilled_if($scope0_reason, 0), $wi__input_as__OR__input_inner = _write_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 2), $fg__input_inner = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_note__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", input.as, { inner: input.inner }, 1, _content_resume("d0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 4)}: ${_text_mark($scope1_id, "b", input.note, $wg__input_note * 2, $scope0_reason, 5)}</b>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "d1", $cg__input_label);
		_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope1_id, "d2", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_note__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $input_label__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_label && "d1", $wg__input_label || $wg__input_note), $cg__input_note && "d2", $wg__input_label || $wg__input_note);
		$wg__input_label || $wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xg", input.label) && _patch_subscribers($scope0_id, "d4", "g"), _filled_guard($scope0_reason, 5) && _patch_write($scope0_id, "xh", input.note) && _patch_subscribers($scope0_id, "d5", "h")), {
		h: input.note,
		g: input.label
	})]), 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 2);
	(!_client_guard($scope0_reason, 2) || !_client_guard($scope0_reason, 3)) && _patch_render($scope0_id, "d3", (($fg__input_as ? " d" : "") + ($fg__input_inner ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 3) && $ui__input_as__OR__input_inner && input.as,
		e: _write_if($scope0_reason, 2) && $ui__input_as__OR__input_inner && input.inner,
		g: $wi__input_as__OR__input_inner && ($ui__input_as__OR__input_inner || _unfilled_if($scope0_reason, 4)) && input.label,
		h: $wi__input_as__OR__input_inner && ($ui__input_as__OR__input_inner || _unfilled_if($scope0_reason, 5)) && input.note,
		i: _write_if($scope0_reason, 4) && $input_label__closures,
		j: _write_if($scope0_reason, 5) && $input_note__closures
	}) || ($fg__input_as && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xd", input.as, !_server_guard($scope0_reason, 2)), $fg__input_inner && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.inner, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_as__OR__input_inner && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "d4", "g"), _filled_guard($scope0_reason, 5) && $ui__input_as__OR__input_inner && _patch_write($scope0_id, "xh", input.note, !_server_guard($scope0_reason, 5)) && _patch_subscribers($scope0_id, "d5", "h"));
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
	_set_scope_reason($uf__input_note << 3 | $uf__input_note << 11);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		as: frame_default,
		inner: card_default,
		label: "Note",
		note: input.note
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
