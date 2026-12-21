// tags/frame.marko
_shells({ b: "b !b0; b b%;<section></section><button>open</button><!><!>" });
var frame_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_footer = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<section>");
	_attr_content("a", $scope0_id, input.content, 0, 1, $scope0_reason, 0);
	let open = false;
	_html(`</section>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}<button>open</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {}, $scope0_id, "c");
	_script($scope0_id, "b0");
	$fg__input_footer && _patch_render($scope0_id, "b2", "g");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		g: input.footer,
		h: open
	}) || $fg__input_footer && _patch_write($scope0_id, "xg", input.footer, !_server_guard($scope0_reason, 1));
});

// tags/plain.marko
_shells({ c: "c,<p>none</p>" });
var plain_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	_html("<p>none</p>");
});

// template.marko
_shells({
	a2: "a2;D ;<i> </i>",
	a0: "a0",
	a: "a;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 3), $wg__input_note = _write_guard($scope0_reason, 3), $cg__input_title = _client_guard($scope0_reason, 5), $wg__input_title = _write_guard($scope0_reason, 5), $ui__input_on = _unfilled_if($scope0_reason, 4), $wi__input_on = _write_if($scope0_reason, 4), $cg__input_on = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const $input_title__closures = /* @__PURE__ */ new Set();
	const Footer = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 3)}</b>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "a1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_note && "a1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xd", input.note) && _patch_subscribers($scope0_id, "a5", "d"), { d: input.note })]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 4) ? 0 : input.on ? frame_default : plain_default, { footer: Footer }, 1, _content("a2", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html(`<i>${_text_mark($scope2_id, "a", input.title, $wg__input_title, $scope0_reason, 5)}</i>`);
		$cg__input_title && _patch_render($scope2_id, "a3");
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_title__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_title && "a3", $wg__input_title);
		$wg__input_title || _resume_branch($scope2_id);
	}, $scope0_id, 0), 0, _write_guard($scope0_reason, 4), $scope0_reason, 4);
	$ui__input_on && _patch_write($scope0_id, "wg", Footer, 1);
	$cg__input_on && _patch_render($scope0_id, "a4");
	_scope($scope0_id, {
		d: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.note,
		f: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 5)) && input.title,
		g: $ui__input_on && Footer,
		i: _write_if($scope0_reason, 3) && $input_note__closures,
		j: _write_if($scope0_reason, 5) && $input_title__closures
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "xd", input.note, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a5", "d"), _filled_guard($scope0_reason, 5) && $ui__input_on && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 5)) && $cg__input_on && _patch_subscribers($scope0_id, "a6", "f"));
}, 1);
