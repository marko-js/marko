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
	a2: "a2",
	a8: "a8;b%;<!><!><!>",
	a: "a; ;<main></main>",
	a5: [[[["Pb", "a8"]]], "; b%;<div></div><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 5), $wg__input_note = _write_guard($scope0_reason, 5), $wg__input_v = _write_guard($scope0_reason, 6), $cg__input_v = _client_guard($scope0_reason, 6), $cg__input_on = _client_guard($scope0_reason, 7), $wg__input_on = _write_guard($scope0_reason, 7), $wi__input_show__OR__input_note__OR__input_v__OR__input_on = _write_if($scope0_reason, 3), $wg__input_show = _write_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 4), $ui__input_on2 = _unfilled_if($scope0_reason, 7), $sg__input_note = _server_guard($scope0_reason, 5), $sg__input_v = _server_guard($scope0_reason, 6), $fg__input_note2 = _filled_guard($scope0_reason, 5), $cg__input_show = _client_guard($scope0_reason, 4), $fg__input_v = _filled_guard($scope0_reason, 6), $wi__input_on = _write_if($scope0_reason, 7);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let $input_on__closures;
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $fg__input_note = _filled_guard($scope0_reason, 5);
			const $if_content__x__closures = /* @__PURE__ */ new Set();
			$input_on__closures ||= /* @__PURE__ */ new Set();
			const x = input.note + "!";
			$fg__input_note && _patch_write($scope1_id, "xc", x, !$sg__input_note) && _patch_subscribers($scope1_id, "a10", "c");
			_html(`<div></div>${_el_mark($scope1_id, "a")}`);
			_await($scope1_id, "b", input.v, (v) => {
				const $scope2_id = _scope_id(), $ui__input_on = _unfilled_if($scope0_reason, 7);
				const $await_content__v__closures = /* @__PURE__ */ new Set();
				_filled_guard($scope0_reason, 6) && $ui__input_on && _patch_write($scope2_id, "xc", v, !$sg__input_v) && _patch_subscribers($scope2_id, "a11", "c");
				_dynamic_tag($scope2_id, "a", _client_renders($scope0_reason, 7) ? 0 : input.on ? card_default : "div", {}, 2, _content_resume("a2", () => {
					const $scope3_id = _scope_id();
					_scope_reason();
					_html(`<em>${_text_mark($scope3_id, "a", x, $wg__input_note, $scope0_reason, 5)} ${_text_mark($scope3_id, "b", v, $wg__input_v * 2, $scope0_reason, 6)}</em>`);
					_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope3_id, "a3", $cg__input_note);
					_unfilled_if($scope0_reason, 6) && _patch_subscribe($scope3_id, "a4", $cg__input_v);
					_subscribe(_unfilled_if($scope0_reason, 6) && $await_content__v__closures, _subscribe(_unfilled_if($scope0_reason, 5) && $if_content__x__closures, _scope($scope3_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope2_id) }), $cg__input_note && "a3", $wg__input_note || $wg__input_v), $cg__input_v && "a4", $wg__input_note || $wg__input_v);
					$wg__input_note || $wg__input_v || _resume_branch($scope3_id);
				}, $scope2_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 6) && _patch_write($scope2_id, "xc", v) && _patch_subscribers($scope2_id, "a11", "c"), { c: v })]), 0, $wg__input_on, $scope0_reason, 7);
				_unfilled_if($scope0_reason, 7) && _patch_subscribe($scope2_id, "a1", $cg__input_on);
				$wi__input_show__OR__input_note__OR__input_v__OR__input_on && _subscribe($ui__input_on && $input_on__closures, _scope($scope2_id, {
					c: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 6)) && v,
					l: _write_if($scope0_reason, 6) && $await_content__v__closures
				}), $cg__input_on && "a1", $wg__input_on);
				$wg__input_on || $wi__input_show__OR__input_note__OR__input_v__OR__input_on && _resume_branch($scope2_id);
			}, 1, 0, 0, $scope0_reason, 6);
			_script($scope1_id, "a0", 1, $fg__input_note);
			$cg__input_note && _patch_render($scope1_id, "a6");
			$cg__input_v && _patch_render($scope1_id, "a7");
			_scope($scope1_id, {
				c: x,
				_: $wi__input_show__OR__input_note__OR__input_v__OR__input_on && _scope_with_id($scope0_id),
				k: _write_if($scope0_reason, 5) && $if_content__x__closures
			});
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_show, 1, 0, 0, ["a5"], $scope0_reason, 4);
	_html(`</main>${_el_mark($scope0_id, "a", $wg__input_show)}`);
	$fg__input_note2 && $cg__input_show && _patch_render($scope0_id, "a6", "e");
	$fg__input_v && $cg__input_show && _patch_render($scope0_id, "a7", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 5)) && input.note,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 6)) && input.v,
		g: $wi__input_show && ($ui__input_show || $ui__input_on2) && input.on,
		j: $wi__input_on && ($ui__input_on2 || $ui__input_show) && $input_on__closures
	}) || ($fg__input_note2 && $ui__input_show && _patch_write($scope0_id, "xe", input.note, !$sg__input_note), $fg__input_v && $ui__input_show && _patch_write($scope0_id, "xf", input.v, !$sg__input_v), _filled_guard($scope0_reason, 7) && $ui__input_show && _patch_write($scope0_id, "xg", input.on, !_server_guard($scope0_reason, 7)) && $cg__input_show && _patch_subscribers($scope0_id, "a9", "g"));
}, 1);
