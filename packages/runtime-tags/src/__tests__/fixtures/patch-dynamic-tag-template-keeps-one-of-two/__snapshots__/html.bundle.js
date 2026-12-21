// tags/both.marko
_shells({ b: "b !b0; b%b%;<button>open</button><!><!><!>" });
var both_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_pieces = _write_guard($scope0_reason, 0), $fg__input_pieces = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const { Shown, Kept } = input.pieces;
	let open = false;
	_html(`<button>open</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", Shown, {}, 2, 0, 0, $wg__input_pieces, $scope0_reason, 0);
	_if(() => {}, $scope0_id, "c");
	_script($scope0_id, "b0");
	$fg__input_pieces && _patch_render($scope0_id, "b2", "i");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		i: Kept,
		j: open
	}) || $fg__input_pieces && _patch_write($scope0_id, "xi", Kept, !_server_guard($scope0_reason, 0));
});

// tags/neither.marko
_shells({ c: "c,<p>none</p>" });
var neither_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	_html("<p>none</p>");
});

// template.marko
_shells({
	a2: "a2",
	a0: "a0",
	a: "a;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_shown_length = _client_guard($scope0_reason, 3), $wg__input_shown_length = _write_guard($scope0_reason, 3), $cg__input_kept = _client_guard($scope0_reason, 4), $wg__input_kept = _write_guard($scope0_reason, 4), $ui__input_on = _unfilled_if($scope0_reason, 5), $wi__input_on = _write_if($scope0_reason, 5);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_shown_length__closures = /* @__PURE__ */ new Set();
	const $input_kept__closures = /* @__PURE__ */ new Set();
	const Shown = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.shown.length, $wg__input_shown_length, $scope0_reason, 3)}</b>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "a1", $cg__input_shown_length);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_shown_length__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_shown_length && "a1", $wg__input_shown_length);
		$wg__input_shown_length || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xe", input.shown?.length) && _patch_subscribers($scope0_id, "a5", "e"), { e: input.shown?.length })]) };
	const Kept = { content: _content_resume("a2", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html(`<i>${_text_mark($scope2_id, "a", input.kept, $wg__input_kept, $scope0_reason, 4)}</i>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a3", $cg__input_kept);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_kept__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_kept && "a3", $wg__input_kept);
		$wg__input_kept || _resume_branch($scope2_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xf", input.kept) && _patch_subscribers($scope0_id, "a6", "f"), { f: input.kept })]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 5) ? 0 : input.on ? both_default : neither_default, { pieces: {
		Shown,
		Kept
	} }, 1, 0, 0, _write_guard($scope0_reason, 5), $scope0_reason, 5);
	$ui__input_on && _patch_write($scope0_id, "wh", Shown, 1);
	$ui__input_on && _patch_write($scope0_id, "wi", Kept, 1);
	_client_guard($scope0_reason, 5) && _patch_render($scope0_id, "a4");
	_scope($scope0_id, {
		e: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.shown?.length,
		f: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 4)) && input.kept,
		h: $ui__input_on && Shown,
		i: $ui__input_on && Kept,
		k: _write_if($scope0_reason, 3) && $input_shown_length__closures,
		l: _write_if($scope0_reason, 4) && $input_kept__closures
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "xe", input.shown?.length, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a5", "e"), _filled_guard($scope0_reason, 4) && $ui__input_on && _patch_write($scope0_id, "xf", input.kept, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a6", "f"));
}, 1);
