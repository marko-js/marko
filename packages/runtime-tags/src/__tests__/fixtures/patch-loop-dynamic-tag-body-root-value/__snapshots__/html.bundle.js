// tags/card.marko
_shells({ b: "b !b0; b%;<button class=toggle>toggle</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b2");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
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
	a: "a; ;<main></main>",
	a3: "a3;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 4), $wg__input_rows = _write_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 4), $cg__input_rows = _client_guard($scope0_reason, 2), $wi__input_rows__OR__input_on__OR__input_note = _write_if($scope0_reason, 1), $wi__input_rows = _write_if($scope0_reason, 2), $ui__input_rows = _unfilled_if($scope0_reason, 2), $ui__input_rows__OR__input_on = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let $input_note__closures;
	_html("<main>");
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id(), $ui__input_on = _unfilled_if($scope0_reason, 3);
		$input_note__closures ||= /* @__PURE__ */ new Set();
		const $for_content__row_label__closures = /* @__PURE__ */ new Set();
		_filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope1_id, "xd", row?.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope1_id, "a6", "d");
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 3) ? 0 : input.on ? card_default : "div", {}, 2, _content_resume("a0", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_html(`<em>${_text_mark($scope2_id, "a", input.note, $wg__input_note, $scope0_reason, 4)} ${_text_mark($scope2_id, "b", row.label, $wg__input_rows * 2, $scope0_reason, 2)}</em>`);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a1", $cg__input_note);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a2", $cg__input_rows);
			_subscribe(_unfilled_if($scope0_reason, 2) && $for_content__row_label__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope2_id, { _: $wi__input_rows__OR__input_on__OR__input_note && _scope_with_id($scope1_id) }), $cg__input_note && "a1", $wg__input_rows || $wg__input_note), $cg__input_rows && "a2", $wg__input_rows || $wg__input_note);
			$wg__input_rows || $wg__input_note || _resume_branch($scope2_id);
		}, $scope1_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xf", input.note) && _patch_subscribers($scope0_id, "a5", "f"), { f: input.note }), $scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope1_id, "xd", row?.label) && _patch_subscribers($scope1_id, "a6", "d"), {
			d: row?.label,
			_: $scope($scope0_id)
		})]), 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
		_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a4");
		$wi__input_rows__OR__input_on__OR__input_note && _scope($scope1_id, {
			d: _write_if($scope0_reason, 3) && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && row?.label,
			_: _scope_with_id($scope0_id),
			i: $wi__input_rows && $for_content__row_label__closures
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a3", $scope0_reason, 2);
	_html(`</main>${_el_mark($scope0_id, "a")}`);
	$fg__input_on && $cg__input_rows && _patch_render($scope0_id, "a4", "e");
	_scope($scope0_id, {
		e: $wi__input_rows && ($ui__input_rows || _unfilled_if($scope0_reason, 3)) && input.on,
		f: _write_if($scope0_reason, 0) && ($ui__input_rows__OR__input_on || _unfilled_if($scope0_reason, 4)) && input.note,
		h: _write_if($scope0_reason, 4) && $input_note__closures
	}) || ($fg__input_on && $ui__input_rows && _patch_write($scope0_id, "xe", input.on, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_rows__OR__input_on && _patch_write($scope0_id, "xf", input.note, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a5", "f"));
}, 1);
