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
const $setup = [[["Pb", "a5"]]];
_shells({
	a2: "a2",
	a5: "a5;b%;<!><!><!>",
	a: [$setup, ";D b%;<main><div></div><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $wg__input_v = _write_guard($scope0_reason, 3), $cg__input_v = _client_guard($scope0_reason, 3), $cg__input_on = _client_guard($scope0_reason, 4), $wg__input_on = _write_guard($scope0_reason, 4), $wi__input_note__OR__input_v__OR__input_on = _write_if($scope0_reason, 1), $fg__input_note = _filled_guard($scope0_reason, 2), $wi__input_on = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const $input_on__closures = /* @__PURE__ */ new Set();
	_html(`<main><div></div>${_el_mark($scope0_id, "a")}`);
	_await($scope0_id, "b", input.v, (v) => {
		const $scope1_id = _scope_id(), $ui__input_on = _unfilled_if($scope0_reason, 4);
		const $await_content__v__closures = /* @__PURE__ */ new Set();
		_filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope1_id, "xc", v, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope1_id, "a7", "c");
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 4) ? 0 : input.on ? card_default : "div", {}, 2, _content_resume("a2", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_html(`<em>${_text_mark($scope2_id, "a", input.note, $wg__input_note, $scope0_reason, 2)} ${_text_mark($scope2_id, "b", v, $wg__input_v * 2, $scope0_reason, 3)}</em>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a3", $cg__input_note);
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a4", $cg__input_v);
			_subscribe(_unfilled_if($scope0_reason, 3) && $await_content__v__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope2_id, { _: $wi__input_note__OR__input_v__OR__input_on && _scope_with_id($scope1_id) }), $cg__input_note && "a3", $wg__input_note || $wg__input_v), $cg__input_v && "a4", $wg__input_note || $wg__input_v);
			$wg__input_note || $wg__input_v || _resume_branch($scope2_id);
		}, $scope1_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope1_id, "xc", v) && _patch_subscribers($scope1_id, "a7", "c"), { c: v })]), 0, $wg__input_on, $scope0_reason, 4);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "a1", $cg__input_on);
		$wi__input_note__OR__input_v__OR__input_on && _subscribe($ui__input_on && $input_on__closures, _scope($scope1_id, {
			c: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && v,
			j: _write_if($scope0_reason, 3) && $await_content__v__closures
		}), $cg__input_on && "a1", $wg__input_on);
		$wg__input_on || $wi__input_note__OR__input_v__OR__input_on && _resume_branch($scope1_id);
	}, 1, 0, 1, $scope0_reason, 3);
	_html("</main>");
	_script($scope0_id, "a0", 1, $fg__input_note);
	_scope($scope0_id, {
		e: input.note,
		h: _write_if($scope0_reason, 2) && $input_note__closures,
		i: $wi__input_on && _unfilled_if($scope0_reason, 4) && $input_on__closures
	}) || $fg__input_note && _patch_write($scope0_id, "xe", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a6", "e");
}, 1);
