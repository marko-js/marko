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

// tags/plain.marko
_shells({ c: "c;D%;<section><!></section>" });
var plain_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a2: "a2",
	a0: "a0",
	a: "a;D%;<main><!></main>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 4), $wg__input_note = _write_guard($scope0_reason, 4), $cg__input_p = _client_guard($scope0_reason, 3), $wg__input_p = _write_guard($scope0_reason, 3), $wi__input_on__OR__input_p__OR__input_note = _write_if($scope0_reason, 1), $ui__input_on = _unfilled_if($scope0_reason, 2), $ui__input_on__OR__input_p = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const $input_p__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.on ? card_default : "div", {}, 10, _content_resume("a0", () => {
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		_scope_reason();
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 3) ? 0 : input.p ? plain_default : "span", {}, 2, _content_resume("a2", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_html(`<em>${_text_mark($scope2_id, "a", input.note, $wg__input_note, $scope0_reason, 4)}</em>`);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a3", $cg__input_note);
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope2_id, { _: $wi__input_on__OR__input_p__OR__input_note && _scope_with_id($scope1_id) }), $cg__input_note && "a3", $wg__input_note);
			$wg__input_note || _resume_branch($scope2_id);
		}, $scope1_id, ($scope) => [$scope && ($scope1_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xf", input.note) && _patch_subscribers($scope0_id, "a5", "f"), { f: input.note }), $scope && { _: $scope($scope0_id) }]), 0, $wg__input_p, $scope0_reason, 3);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "a1", $cg__input_p);
		$wi__input_on__OR__input_p__OR__input_note && _subscribe(_unfilled_if($scope0_reason, 3) && $input_p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_p && "a1", $wg__input_p);
		$wg__input_p || $wi__input_on__OR__input_p__OR__input_note && _resume_branch($scope1_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || (_filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xe", input.p) && _patch_subscribers($scope0_id, "a4", "e"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xf", input.note) && _patch_subscribers($scope0_id, "a5", "f")), {
		f: input.note,
		e: input.p
	})]), 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	_html("</main>");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.p,
		f: _write_if($scope0_reason, 0) && ($ui__input_on__OR__input_p || _unfilled_if($scope0_reason, 4)) && input.note,
		h: _write_if($scope0_reason, 4) && $input_note__closures,
		g: _write_if($scope0_reason, 3) && $input_p__closures
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "xe", input.p, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a4", "e"), _filled_guard($scope0_reason, 4) && $ui__input_on__OR__input_p && _patch_write($scope0_id, "xf", input.note, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a5", "f"));
}, 1);
