// tags/keep.marko
const $template = "<button class=reset>reset</button><div><!></div>";
const $walks = " bD%l";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0; bD%;<button class=reset>reset</button><div><!></div>" });
var keep_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<button class=reset>reset</button>${_el_mark($scope0_id, "a")}<div>`);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : c, {}, 2, 0, 0, 1, _client_guard($scope0_reason, 0) << 1, 0, 1);
	_html("</div>");
	_script($scope0_id, "b0");
	_scope($scope0_id, { e: input.content }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a4: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_bs = _write_guard($scope0_reason, 0), $wg__input_note = _write_guard($scope0_reason, 1), $wi__input_bs = _write_if($scope0_reason, 0), $sg__input_note = _server_guard($scope0_reason, 1), $wi__input_note = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_note__closures;
	_for_of(input.bs, (b) => {
		const $scope1_id = _scope_id();
		$input_note__closures ||= /* @__PURE__ */ new Set();
		const $for_content__b__closures = /* @__PURE__ */ new Set();
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "xc", b, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope1_id, "a3", "c");
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		keep_default({ content: _content_resume("a2", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`${_text_mark($scope2_id, "a", b, $wg__input_bs)}:${_text_mark($scope2_id, "b", input.note, $wg__input_note * 2)}`);
			_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "a0");
			_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "a1");
			_subscribe($wi__input_bs && $for_content__b__closures, _subscribe($wi__input_note && $input_note__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a0", $wg__input_bs || $wg__input_note), "a1", $wg__input_bs || $wg__input_note);
		}, $scope1_id) });
		_patch_child_end();
		_scope($scope1_id, {
			c: b,
			_: _scope_with_id($scope0_id),
			g: $wi__input_bs && $for_content__b__closures,
			a: _existing_scope($childScope)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a4", $scope0_reason, 0);
	_scope($scope0_id, {
		e: (!$sg__input_note || _unfilled_if($scope0_reason, 0) || $input_note__closures) && input.note,
		f: $wi__input_note && $input_note__closures
	}) || _filled_guard($scope0_reason, 1) && (!$sg__input_note || _unfilled_if($scope0_reason, 0) || $input_note__closures) && _patch_write($scope0_id, "xe", input.note, !$sg__input_note) && _patch_subscribers($scope0_id, "a5", "e");
}, 1);
