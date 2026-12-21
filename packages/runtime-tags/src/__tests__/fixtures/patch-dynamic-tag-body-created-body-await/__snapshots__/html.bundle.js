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
	a4: "a4;D%c%;<em><!> <!></em>",
	a0: [[[["Pa", "a4"]]]],
	a: "a;D%;<main><!></main>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 4), $wg__input_w = _write_guard($scope0_reason, 3), $wg__input_note = _write_guard($scope0_reason, 4), $wi__input_on__OR__input_w__OR__input_note = _write_if($scope0_reason, 1), $ui__input_on = _unfilled_if($scope0_reason, 2), $wi__input_on = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const $input_w__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.on ? card_default : "div", {}, 2, _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_await($scope1_id, "a", input.w, (w) => {
			const $scope2_id = _scope_id();
			_html(`<em>${_text_mark($scope2_id, "a", input.note, $wg__input_note, $scope0_reason, 4)} ${_text_mark($scope2_id, "b", w, $wg__input_w * 2, $scope0_reason, 3)}</em>`);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a2", $cg__input_note);
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope2_id, {}), $cg__input_note && "a2", $wg__input_w || $wg__input_note);
			$wg__input_w || $wg__input_note || _resume_branch($scope2_id);
		}, 1, 0, 0, $scope0_reason, 3);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "a1", 1);
		$wi__input_on__OR__input_w__OR__input_note && _subscribe(_unfilled_if($scope0_reason, 3) && $input_w__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 3) && "a1", 0);
		$wi__input_on__OR__input_w__OR__input_note && _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xe", input.w) && _patch_subscribers($scope0_id, "a3", "e"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xf", input.note) && _patch_subscribers($scope0_id, "a5", "f")), {
		f: input.note,
		e: input.w
	})]), 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	_html("</main>");
	_scope($scope0_id, {
		e: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.w,
		f: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 4)) && input.note,
		h: _write_if($scope0_reason, 4) && $input_note__closures,
		g: _write_if($scope0_reason, 3) && $input_w__closures
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "xe", input.w, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a3", "e"), _filled_guard($scope0_reason, 4) && $ui__input_on && _patch_write($scope0_id, "xf", input.note, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a5", "f"));
}, 1);
