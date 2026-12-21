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
const $template = "<!><!><!>";
const $setup = [[["Pa", "b4"]]];
_shells({
	b1: "b1",
	b4: "b4;b%;<!><!><!>",
	b: [$setup, ";b%;<!><!><!>"]
});
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 4), $wg__input_v = _write_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 4), $cg__input_v = _client_guard($scope0_reason, 2), $cg__input_on = _client_guard($scope0_reason, 3), $wg__input_on = _write_guard($scope0_reason, 3), $wi__input_v__OR__input_on__OR__input_note = _write_if($scope0_reason, 1), $ui__input_on2 = _unfilled_if($scope0_reason, 3), $wi__input_on = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const $input_on__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.v, (v) => {
		const $scope1_id = _scope_id(), $ui__input_on = _unfilled_if($scope0_reason, 3);
		const $await_content__v__closures = /* @__PURE__ */ new Set();
		_filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope1_id, "xc", v, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope1_id, "b6", "c");
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 3) ? 0 : input.on ? keeper_default : "div", {}, 2, _content_resume("b1", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_html(`<em>${_text_mark($scope2_id, "a", input.note, $wg__input_note, $scope0_reason, 4)} ${_text_mark($scope2_id, "b", v, $wg__input_v * 2, $scope0_reason, 2)}</em>`);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "b2", $cg__input_note);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b3", $cg__input_v);
			_subscribe(_unfilled_if($scope0_reason, 2) && $await_content__v__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope2_id, { _: $wi__input_v__OR__input_on__OR__input_note && _scope_with_id($scope1_id) }), $cg__input_note && "b2", $wg__input_v || $wg__input_note), $cg__input_v && "b3", $wg__input_v || $wg__input_note);
			$wg__input_v || $wg__input_note || _resume_branch($scope2_id);
		}, $scope1_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xf", input.note) && _patch_subscribers($scope0_id, "b5", "f"), { f: input.note }), $scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope1_id, "xc", v) && _patch_subscribers($scope1_id, "b6", "c"), {
			c: v,
			_: $scope($scope0_id)
		})]), 0, $wg__input_on, $scope0_reason, 3);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "b0", $cg__input_on);
		$wi__input_v__OR__input_on__OR__input_note && _subscribe($ui__input_on && $input_on__closures, _scope($scope1_id, {
			c: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && v,
			i: _write_if($scope0_reason, 2) && $await_content__v__closures
		}), $cg__input_on && "b0", $wg__input_on);
		$wg__input_on || $wi__input_v__OR__input_on__OR__input_note && _resume_branch($scope1_id);
	}, 1, 0, 1, $scope0_reason, 2);
	_scope($scope0_id, {
		f: $wi__input_on && ($ui__input_on2 || _unfilled_if($scope0_reason, 4)) && input.note,
		h: _write_if($scope0_reason, 4) && $input_note__closures,
		g: $wi__input_on && $ui__input_on2 && $input_on__closures
	}) || _filled_guard($scope0_reason, 4) && $ui__input_on2 && _patch_write($scope0_id, "xf", input.note, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "b5", "f");
});

// template.marko
_shells({
	a: "a; ;<main></main>",
	a0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_on = _updates_from($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_on = _filled_guard($scope0_reason, 2), $fg__input_v = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_on << 1 | _updates_from($scope0_reason, 0) << 3 | _updates_from($scope0_reason, 3) << 5 | $uf__input_on << 7);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			card_default({
				note: "n",
				on: input.on,
				v: input.v
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a1");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a2");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_show, 1, 0, 0, ["a0"], $scope0_reason, 1);
	_html(`</main>${_el_mark($scope0_id, "a", $wg__input_show)}`);
	$fg__input_on && $cg__input_show && _patch_render($scope0_id, "a1", "e");
	$fg__input_v && $cg__input_show && _patch_render($scope0_id, "a2", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.on,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.v
	}) || ($fg__input_on && $ui__input_show && _patch_write($scope0_id, "xe", input.on, !_server_guard($scope0_reason, 2)), $fg__input_v && $ui__input_show && _patch_write($scope0_id, "xf", input.v, !_server_guard($scope0_reason, 3)));
}, 1);
