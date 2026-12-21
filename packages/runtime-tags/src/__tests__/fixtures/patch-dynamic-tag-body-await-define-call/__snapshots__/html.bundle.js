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
	a3: "a3 >>>a>",
	a7: "a7;b%;<!><!><!>",
	a: "a; ;<main></main>",
	a5: [[[["Pa", "a7"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 3), $wg__input_note = _write_guard($scope0_reason, 3), $cg__input_on = _client_guard($scope0_reason, 6), $wg__input_on = _write_guard($scope0_reason, 6), $wi__input_show__OR__input_on = _write_if($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 4), $ui__input_on = _unfilled_if($scope0_reason, 6), $wi__input_show = _write_if($scope0_reason, 4), $ui__input_show__OR__input_on = _unfilled_if($scope0_reason, 0), $fg__input_v = _filled_guard($scope0_reason, 5), $cg__input_show = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	let $input_on__closures;
	const Body = { content: _content("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<em>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 3)}</em>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "a1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_note && "a1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			$input_on__closures ||= /* @__PURE__ */ new Set();
			_await($scope2_id, "a", input.v, (v) => {
				const $scope3_id = _scope_id();
				_dynamic_tag($scope3_id, "a", _client_renders($scope0_reason, 6) ? 0 : input.on ? card_default : "div", {}, 10, _content_resume("a3", () => {
					const $scope4_id = _scope_id();
					_scope_reason();
					const $childScope = _peek_scope_id($scope4_id, "a", 0, 0, $scope0_id);
					Body.content({});
					_patch_child_end($childScope, $scope0_id);
					_scope($scope4_id, {
						_: $wi__input_show__OR__input_on && _scope_with_id($scope3_id),
						a: _existing_scope($childScope)
					});
				}, $scope3_id, ($scope) => [
					$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xd", input.note) && _patch_subscribers($scope0_id, "a4", "d"), { d: input.note }),
					$scope && { _: $scope($scope0_id) },
					$scope && { _: $scope($scope2_id) }
				]), 0, $wg__input_on, $scope0_reason, 6);
				_unfilled_if($scope0_reason, 6) && _patch_subscribe($scope3_id, "a2", $cg__input_on);
				$wi__input_show__OR__input_on && _subscribe(_unfilled_if($scope0_reason, 6) && $input_on__closures, _scope($scope3_id, {}), $cg__input_on && "a2", $wg__input_on);
				$wg__input_on || $wi__input_show__OR__input_on && _resume_branch($scope3_id);
			}, 1, 0, 0, $scope0_reason, 5);
			_client_guard($scope0_reason, 5) && _patch_render($scope2_id, "a6");
			_write_if($scope0_reason, 2) && _scope($scope2_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_show, 1, 0, 0, ["a5"], $scope0_reason, 4);
	_html(`</main>${_el_mark($scope0_id, "a", $wg__input_show)}`);
	$fg__input_v && $cg__input_show && _patch_render($scope0_id, "a6", "f");
	_scope($scope0_id, {
		d: $wi__input_show__OR__input_on && ($ui__input_show__OR__input_on || _unfilled_if($scope0_reason, 3)) && input.note,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 5)) && input.v,
		g: $wi__input_show && ($ui__input_show || $ui__input_on) && input.on,
		h: _write_if($scope0_reason, 3) && $input_note__closures,
		j: _write_if($scope0_reason, 6) && ($ui__input_on || $ui__input_show) && $input_on__closures
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_show__OR__input_on && _patch_write($scope0_id, "xd", input.note, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a4", "d"), $fg__input_v && $ui__input_show && _patch_write($scope0_id, "xf", input.v, !_server_guard($scope0_reason, 5)), _filled_guard($scope0_reason, 6) && $ui__input_show && _patch_write($scope0_id, "xg", input.on, !_server_guard($scope0_reason, 6)) && $cg__input_show && _patch_subscribers($scope0_id, "a8", "g"));
}, 1);
