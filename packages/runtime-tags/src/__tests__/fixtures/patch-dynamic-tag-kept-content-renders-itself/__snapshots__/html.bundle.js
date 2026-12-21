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

// template.marko
_shells({
	a0: "a0",
	a: "a;b%;<!><!><!>",
	a5: "a5;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_flat = _updates_from($scope0_reason, 3), $cg__input_flat = _client_guard($scope0_reason, 3), $wg__input_flat = _write_guard($scope0_reason, 3), $wi__input_flat__OR__input_plain = _write_if($scope0_reason, 0), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $ui__input_flat__OR__input_plain = _unfilled_if($scope0_reason, 0), $ui__input_flat2 = _unfilled_if($scope0_reason, 3), $ui__input_plain = _unfilled_if($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_flat__closures = /* @__PURE__ */ new Set();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const Tree = { content: _content_resume("a0", ({ depth }) => {
		const $scope1_id = _scope_id(), $ui__input_flat = _unfilled_if($scope0_reason, 3);
		const $scope1_reason = _scope_reason(), $wg__depth = _write_guard($scope1_reason, 0), $wi__depth = _write_if($scope1_reason, 0);
		$ui__input_flat && _patch_write($scope1_id, "xe", depth);
		_html(`<i>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 2)}</i>`);
		_if(() => {
			if (depth) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "a", _client_renders((2 | $uf__input_flat) << 1, 0) ? 0 : input.flat ? "hr" : Tree, { depth: depth - 1 }, 1, 0, 0, $wg__input_flat || $wg__depth, (2 | $uf__input_flat) << 1, 0);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a2");
				_patch_render($scope2_id, "a8", "^e" + (_filled_guard($scope0_reason, 3) ? " ^^e" : ""), (2 | $uf__input_flat) << 1, 0);
				($wi__input_flat__OR__input_plain || $wi__depth) && _subscribe(_unfilled_if($scope0_reason, 3) && $input_flat__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_flat && "a2", $wg__input_flat || $wg__depth);
				$wg__input_flat || $wg__depth || ($wi__input_flat__OR__input_plain || $wi__depth) && _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "b", 1, $wg__depth, 1, 0, 0, ["a5"]);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, {
			e: $ui__input_flat && depth,
			_: (_write_if($scope0_reason, 1) || $wi__depth) && _scope_with_id($scope0_id)
		}), $cg__input_note && "a1", $wg__input_note || $wg__depth);
		$wg__input_note || $wg__depth || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.note) && _patch_subscribers($scope0_id, "a4", "d"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xe", input.flat) && _patch_subscribers($scope0_id, "a6", "e"), _patch_write($scope0_id, "wg", Tree)), {
		g: Tree,
		e: input.flat,
		d: input.note
	})]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 4) ? 0 : input.plain ? "div" : card_default, { content: Tree }, 9, 0, 0, _write_guard($scope0_reason, 4), $scope0_reason, 4);
	$ui__input_flat__OR__input_plain && _patch_write($scope0_id, "wg", Tree, 1);
	_client_guard($scope0_reason, 4) && _patch_render($scope0_id, "a3");
	_scope($scope0_id, {
		d: $wi__input_flat__OR__input_plain && ($ui__input_flat__OR__input_plain || _unfilled_if($scope0_reason, 2)) && input.note,
		e: _write_if($scope0_reason, 4) && ($ui__input_plain || $ui__input_flat2) && input.flat,
		g: ($ui__input_flat__OR__input_plain || $ui__input_flat2 || $ui__input_plain) && Tree,
		j: _write_if($scope0_reason, 3) && $input_flat__closures,
		i: _write_if($scope0_reason, 2) && $input_note__closures
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_flat__OR__input_plain && _patch_write($scope0_id, "xd", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a4", "d"), _filled_guard($scope0_reason, 3) && $ui__input_plain && _patch_write($scope0_id, "xe", input.flat, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a6", "e"));
}, 1);
