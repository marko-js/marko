// tags/card.marko
_shells({ b: "b !b1; b%;<button class=toggle>toggle</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b0");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "b1");
	$fg__input_content && _patch_render($scope0_id, "b0", "e");
	_patch_let($scope0_id, "b2", open);
	_scope($scope0_id, {
		e: input.content,
		f: open
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [[["Pa", "a12"]]];
_shells({
	a0: "a0",
	a11: "a11;b%;<!><!><!>",
	a5: [[[["Pa", "a11"]]]],
	a12: "a12;b%;<!><!><!>",
	a: [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 7), $wg__input_w = _write_guard($scope0_reason, 5), $wg__input_note = _write_guard($scope0_reason, 7), $cg__input_w = _client_guard($scope0_reason, 5), $cg__input_inner = _client_guard($scope0_reason, 6), $wg__input_inner = _write_guard($scope0_reason, 6), $wi__input_outer__OR__input_w__OR__input_inner__OR__input_note = _write_if($scope0_reason, 2), $cg__input_outer = _client_guard($scope0_reason, 4), $wg__input_outer = _write_guard($scope0_reason, 4), $ui__input_outer = _unfilled_if($scope0_reason, 4), $wi__input_outer = _write_if($scope0_reason, 4), $sg__input_w = _server_guard($scope0_reason, 5), $ui__input_outer__OR__input_inner = _unfilled_if($scope0_reason, 0), $wi__input_inner = _write_if($scope0_reason, 6), $wi__input_w = _write_if($scope0_reason, 5);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const $input_inner__closures = /* @__PURE__ */ new Set();
	const $input_w__closures = /* @__PURE__ */ new Set();
	const $input_outer__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_await($scope0_id, "a", input.v, (v) => {
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 4) ? 0 : input.outer ? card_default : "div", {}, 10, _content_resume("a5", () => {
			const $scope2_id = _scope_id(), $scope2_page = _page_render();
			_scope_reason();
			_await($scope2_id, "a", input.w, (w) => {
				const $scope3_id = _scope_id(), $ui__input_inner = _unfilled_if($scope0_reason, 6);
				const $await_content2__w__closures = /* @__PURE__ */ new Set();
				_dynamic_tag($scope3_id, "a", _client_renders($scope0_reason, 6) ? 0 : input.inner ? card_default : "section", {}, 2, _content_resume("a0", () => {
					const $scope4_id = _scope_id();
					_scope_reason();
					_html(`<em>${_text_mark($scope4_id, "a", input.note, $wg__input_note, $scope0_reason, 7)} ${_text_mark($scope4_id, "b", w, $wg__input_w * 2, $scope0_reason, 5)}</em>`);
					_unfilled_if($scope0_reason, 7) && _patch_subscribe($scope4_id, "a1", $cg__input_note);
					_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope4_id, "a2", $cg__input_w);
					_subscribe(_unfilled_if($scope0_reason, 5) && $await_content2__w__closures, _subscribe(_unfilled_if($scope0_reason, 7) && $input_note__closures, _scope($scope4_id, { _: $wi__input_outer__OR__input_w__OR__input_inner__OR__input_note && _scope_with_id($scope3_id) }), $cg__input_note && "a1", $wg__input_w || $wg__input_note), $cg__input_w && "a2", $wg__input_w || $wg__input_note);
					$wg__input_w || $wg__input_note || _resume_branch($scope4_id);
				}, $scope3_id, ($scope) => $scope2_page ? [
					{ h: input.note },
					{ _: $scope($scope0_id) },
					{ _: $scope($scope1_id) },
					{
						c: w,
						_: $scope($scope2_id)
					}
				] : []), 0, $wg__input_inner, $scope0_reason, 6, 0, void 0, 0, 0, "a0");
				_unfilled_if($scope0_reason, 6) && _patch_subscribe($scope3_id, "a3", $cg__input_inner);
				$wi__input_outer__OR__input_w__OR__input_inner__OR__input_note && _subscribe($ui__input_inner && $input_inner__closures, _scope($scope3_id, {
					c: $wi__input_inner && ($ui__input_inner || _unfilled_if($scope0_reason, 5)) && w,
					m: $wi__input_w && $await_content2__w__closures
				}), $cg__input_inner && "a3", $wg__input_inner);
				_filled_guard($scope0_reason, 5) && (_client_branch_if("a0", $scope3_id) || $ui__input_inner) && _patch_write($scope3_id, "xc", w, !$sg__input_w) && _patch_subscribers($scope3_id, "a4", "c");
				$wg__input_inner || $wi__input_outer__OR__input_w__OR__input_inner__OR__input_note && _resume_branch($scope3_id);
			}, 1, 0, 0, 1, $scope0_reason, 5);
			_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope2_id, "a6", 1);
			$wi__input_outer__OR__input_w__OR__input_inner__OR__input_note && _subscribe(_unfilled_if($scope0_reason, 5) && $input_w__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_w && "a6", 0);
			$wi__input_outer__OR__input_w__OR__input_inner__OR__input_note && _resume_branch($scope2_id);
		}, $scope1_id, ($scope2) => $scope0_page ? [{
			h: input.note,
			g: input.inner,
			f: input.w
		}, { _: $scope2($scope0_id) }] : []), 0, $wg__input_outer, $scope0_reason, 4, 0, void 0, 0, 0, "a5");
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "a7", $cg__input_outer);
		$wi__input_outer__OR__input_w__OR__input_inner__OR__input_note && _subscribe(_unfilled_if($scope0_reason, 4) && $input_outer__closures, _scope($scope1_id, {}), $cg__input_outer && "a7", $wg__input_outer);
		$wg__input_outer || $wi__input_outer__OR__input_w__OR__input_inner__OR__input_note && _resume_branch($scope1_id);
	}, 1, 0, 1, 1, $scope0_reason, 3);
	_html("</main>");
	_scope($scope0_id, {
		f: $wi__input_outer && input.w,
		g: $wi__input_outer && ($ui__input_outer || _unfilled_if($scope0_reason, 6)) && input.inner,
		h: _write_if($scope0_reason, 0) && ($ui__input_outer__OR__input_inner || _unfilled_if($scope0_reason, 7)) && input.note,
		l: _write_if($scope0_reason, 7) && $input_note__closures,
		k: $wi__input_inner && $input_inner__closures,
		j: $wi__input_w && $input_w__closures,
		i: $wi__input_outer && $ui__input_outer && $input_outer__closures
	}) || (_filled_guard($scope0_reason, 5) && (_client_branch_if("a5", $scope0_id) || $ui__input_outer) && _patch_write($scope0_id, "xf", input.w, !$sg__input_w) && _patch_subscribers($scope0_id, "a8", "f"), _filled_guard($scope0_reason, 6) && (_client_branch_if("a5", $scope0_id) || $ui__input_outer) && _patch_write($scope0_id, "xg", input.inner, !_server_guard($scope0_reason, 6)) && _patch_subscribers($scope0_id, "a9", "g"), _filled_guard($scope0_reason, 7) && (_client_branch_if("a5", $scope0_id) || _client_branch_if("a0", $scope0_id) || $ui__input_outer__OR__input_inner) && _patch_write($scope0_id, "xh", input.note, !_server_guard($scope0_reason, 7)) && _patch_subscribers($scope0_id, "a10", "h"));
}, 1);
