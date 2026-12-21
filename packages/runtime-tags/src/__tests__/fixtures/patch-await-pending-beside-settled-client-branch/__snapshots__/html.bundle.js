// tags/card.marko
_shells({ b: "b !;b%;<!><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b1");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a");
	$fg__input_content && _patch_render($scope0_id, "b1", "d");
	_patch_let($scope0_id, "b0", open);
	_scope($scope0_id, { d: input.content }) || $fg__input_content && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [[["Pa", "a4"], ["Pb", "a7"]]];
_shells({
	a7: "a7; ; ",
	a1: "a1",
	a4: "a4;b%;<!><!><!>",
	a: [$setup, ";b%b%;<!><!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 4), $wg__input_v = _write_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 4), $cg__input_v = _client_guard($scope0_reason, 2), $cg__input_tag = _client_guard($scope0_reason, 3), $wg__input_tag = _write_guard($scope0_reason, 3), $wi__input_v__OR__input_tag__OR__input_note = _write_if($scope0_reason, 1), $ui__input_tag2 = _unfilled_if($scope0_reason, 3), $wi__input_tag = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const $input_tag__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.v, (v) => {
		const $scope1_id = _scope_id(), $ui__input_tag = _unfilled_if($scope0_reason, 3);
		const $await_content__v__closures = /* @__PURE__ */ new Set();
		_filled_guard($scope0_reason, 2) && $ui__input_tag && _patch_write($scope1_id, "xc", v, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope1_id, "a6", "c");
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 3) ? 0 : input.tag || card_default, {}, 2, _content_resume("a1", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_html(`<em>${_text_mark($scope2_id, "a", input.note, $wg__input_note, $scope0_reason, 4)} ${_text_mark($scope2_id, "b", v, $wg__input_v * 2, $scope0_reason, 2)}</em>`);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a2", $cg__input_note);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a3", $cg__input_v);
			_subscribe(_unfilled_if($scope0_reason, 2) && $await_content__v__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope2_id, { _: $wi__input_v__OR__input_tag__OR__input_note && _scope_with_id($scope1_id) }), $cg__input_note && "a2", $wg__input_v || $wg__input_note), $cg__input_v && "a3", $wg__input_v || $wg__input_note);
			$wg__input_v || $wg__input_note || _resume_branch($scope2_id);
		}, $scope1_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xg", input.note) && _patch_subscribers($scope0_id, "a5", "g"), { g: input.note }), $scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope1_id, "xc", v) && _patch_subscribers($scope1_id, "a6", "c"), {
			c: v,
			_: $scope($scope0_id)
		})]), 0, $wg__input_tag, $scope0_reason, 3);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "a0", $cg__input_tag);
		$wi__input_v__OR__input_tag__OR__input_note && _subscribe($ui__input_tag && $input_tag__closures, _scope($scope1_id, {
			c: $wi__input_tag && ($ui__input_tag || _unfilled_if($scope0_reason, 2)) && v,
			k: _write_if($scope0_reason, 2) && $await_content__v__closures
		}), $cg__input_tag && "a0", $wg__input_tag);
		$wg__input_tag || $wi__input_v__OR__input_tag__OR__input_note && _resume_branch($scope1_id);
	}, 1, 0, 1, $scope0_reason, 2);
	_await($scope0_id, "b", input.w, (w) => {
		const $scope3_id = _scope_id();
		_html(_text_mark($scope3_id, "a", w, _write_guard($scope0_reason, 5) * 2, $scope0_reason, 5));
		_scope($scope3_id, {});
	}, 1, 0, 1, $scope0_reason, 5);
	_scope($scope0_id, {
		g: $wi__input_tag && ($ui__input_tag2 || _unfilled_if($scope0_reason, 4)) && input.note,
		j: _write_if($scope0_reason, 4) && $input_note__closures,
		i: $wi__input_tag && $ui__input_tag2 && $input_tag__closures
	}) || _filled_guard($scope0_reason, 4) && $ui__input_tag2 && _patch_write($scope0_id, "xg", input.note, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a5", "g");
}, 1);
