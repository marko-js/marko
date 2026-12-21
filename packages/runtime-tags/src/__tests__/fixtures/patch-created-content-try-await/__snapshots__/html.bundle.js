// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b0: "b0;D%;<section><!></section>"
});
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html("<section>");
			_dynamic_tag($scope1_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_html("</section>");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "b1");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["b0"], $scope0_reason, 1);
	$fg__input_content && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "b1", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.content }) || $fg__input_content && $ui__input_show && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a8: "a8;D%c%;<p><!>:<!></p>",
	a6: [[[["Pa", "a8"]]]],
	a0: [[[[
		"Ta",
		"a6",
		"",
		"a1"
	]]]],
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_id = _write_guard($scope0_reason, 3), $cg__input_id = _client_guard($scope0_reason, 3), $wi__input_id = _write_if($scope0_reason, 3), $wg__input_value = _write_guard($scope0_reason, 4), $cg__input_value = _client_guard($scope0_reason, 4), $wi__input_show__OR__input_id__OR__input_value = _write_if($scope0_reason, 1), $uf__input_show = _updates_from($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_id__closures = /* @__PURE__ */ new Set();
	const $input_value__closures = /* @__PURE__ */ new Set();
	_set_scope_reason($uf__input_show << 1 | $uf__input_show << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		show: input.show,
		content: _content_resume("a0", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "a", input.value, (v) => {
					const $scope4_id = _scope_id();
					_html(`<p>${_text_mark($scope4_id, "a", input.id, $wg__input_id, $scope0_reason, 3)}:${_text_mark($scope4_id, "b", v, $wg__input_value * 2, $scope0_reason, 4)}</p>`);
					$cg__input_id && _patch_render($scope4_id, "a4");
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_id__closures, _scope($scope4_id, { Cg: $wi__input_id && 1 }), $cg__input_id && "a4", $wg__input_id || $wg__input_value);
					$wg__input_id || $wg__input_value || _resume_branch($scope4_id);
				}, 1, 0, 0, $scope0_reason, 4);
				$cg__input_value && _patch_render($scope3_id, "a3");
				$wi__input_show__OR__input_id__OR__input_value && _subscribe(_unfilled_if($scope0_reason, 4) && $input_value__closures, _scope($scope3_id, { _: _scope_with_id($scope1_id) }), $cg__input_value && "a3", 0);
				$wi__input_show__OR__input_id__OR__input_value && _resume_branch($scope3_id);
			}, () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`loading ${_text_mark($scope2_id, "a", input.id, $wg__input_id * 2)}`);
				$cg__input_id && _patch_render($scope2_id, "a2");
				_subscribe($wi__input_id && $input_id__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a2", $wg__input_id);
			}, void 0, "a1");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, {
		e: input.id,
		f: _write_if($scope0_reason, 2) && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.value,
		g: $wi__input_id && $input_id__closures,
		h: _write_if($scope0_reason, 4) && $input_value__closures,
		a: _existing_scope($childScope)
	}) || (_filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xe", input.id, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a5", "e"), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "xf", input.value, !_server_guard($scope0_reason, 4)) && _client_guard($scope0_reason, 2) && _patch_subscribers($scope0_id, "a7", "f"));
}, 1);
