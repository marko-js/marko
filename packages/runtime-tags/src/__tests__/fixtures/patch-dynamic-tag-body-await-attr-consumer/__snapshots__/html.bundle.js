// tags/keeper.marko
_shells({ c: "c !c0; b%;<button class=toggle>toggle</button><!><!>" });
var keeper_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "c2");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "c0");
	$fg__input_content && _patch_render($scope0_id, "c2", "e");
	_patch_let($scope0_id, "c1", open);
	_scope($scope0_id, {
		e: input.content,
		f: open
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// tags/card.marko
_shells({
	b3: "b3;b%;<!><!><!>",
	b: "b;b%;<!><!><!>",
	b1: [[[["Pa", "b3"]]], ";b%;<!><!><!>"]
});
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 2), $wg__input_p__OR__input_content = _write_guard($scope0_reason, 0), $cg__input_p = _client_guard($scope0_reason, 1), $wi__input_p__OR__input_content = _write_if($scope0_reason, 0), $ui__input_p__OR__input_content = _unfilled_if($scope0_reason, 0), $ui__input_p = _unfilled_if($scope0_reason, 1), $wi__input_content = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_content__closures;
	_if(() => {
		if (input.p) {
			const $scope1_id = _scope_id();
			$input_content__closures ||= /* @__PURE__ */ new Set();
			_await($scope1_id, "a", input.p, (x) => {
				const $scope2_id = _scope_id(), $ui__input_content = _unfilled_if($scope0_reason, 2), $fg__input_p = _filled_guard($scope0_reason, 1);
				$fg__input_p && $ui__input_content && _patch_write($scope2_id, "xc", x, !_server_guard($scope0_reason, 1));
				_dynamic_tag($scope2_id, "a", _client_renders($scope0_reason, 0) ? 0 : x ? keeper_default : "div", { content: input.content }, 1, 0, 0, $wg__input_p__OR__input_content, $scope0_reason, 0);
				_unfilled_if($scope0_reason, 2) && ($cg__input_content || $cg__input_p) && _patch_subscribe($scope2_id, "b0");
				_patch_render($scope2_id, "b5", ((_filled_guard($scope0_reason, 2) ? " ^^e" : "") + ($fg__input_p ? " c" : "")).slice(1), $scope0_reason, 0);
				$wi__input_p__OR__input_content && _subscribe($ui__input_content && $input_content__closures, _scope($scope2_id, { c: $wi__input_content && _unfilled_if($scope0_reason, 0) && x }), $cg__input_content && "b0", $wg__input_p__OR__input_content);
			}, 1, 0, 0, $scope0_reason, 1);
			$cg__input_p && _patch_render($scope1_id, "b2");
			$wi__input_p__OR__input_content && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["b1"], $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && $ui__input_p__OR__input_content && input.content,
		g: $wi__input_content && ($ui__input_p__OR__input_content || $ui__input_p) && $input_content__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_p && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2)) && $cg__input_p && _patch_subscribers($scope0_id, "b4", "e");
});

// template.marko
_shells({
	a0: "a0",
	a: "a;D%;<main><!></main>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 4), $wg__input_note = _write_guard($scope0_reason, 4), $ui__input_on__OR__input_p = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 2), $fg__input_p = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.on ? card_default : "div", { p: input.on && input.p }, 1, _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<em>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 4)}</em>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "a1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_note && "a1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xg", input.note) && _patch_subscribers($scope0_id, "a3", "g"), { g: input.note })]), 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</main>");
	(!_client_guard($scope0_reason, 2) || !_client_guard($scope0_reason, 3)) && _patch_render($scope0_id, "a2", (($fg__input_on ? " d" : "") + ($fg__input_p ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 3) && $ui__input_on__OR__input_p && input.on,
		e: _write_if($scope0_reason, 2) && $ui__input_on__OR__input_p && input.p,
		g: _write_if($scope0_reason, 0) && ($ui__input_on__OR__input_p || _unfilled_if($scope0_reason, 4)) && input.note,
		h: _write_if($scope0_reason, 4) && $input_note__closures
	}) || ($fg__input_on && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xd", input.on, !_server_guard($scope0_reason, 2)), $fg__input_p && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.p, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_on__OR__input_p && _patch_write($scope0_id, "xg", input.note, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a3", "g"));
}, 1);
