// tags/one.marko
_shells({ b: "b;Db%;<i>one <!></i>" });
var one_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>one ${_text_mark($scope0_id, "a", input.id, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {});
});

// tags/two.marko
_shells({ c: "c;Db%;<b>two <!></b>" });
var two_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>two ${_text_mark($scope0_id, "a", input.id, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</b>`);
	_scope($scope0_id, {});
});

// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	d: "d;b%;<!><!><!>",
	d1: "d1;D%;<section><!></section>"
});
var wrap_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html("<section>");
			_dynamic_tag($scope1_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_html("</section>");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "d0");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["d1"], $scope0_reason, 1);
	$fg__input_content && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "d0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.content }) || $fg__input_content && $ui__input_show && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a9: "a9;D ;<p> </p>",
	a6: [[[[
		"Tb",
		"a9",
		"",
		"a2"
	]]]],
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_id = _write_if($scope0_reason, 4), $cg__input_id = _client_guard($scope0_reason, 4), $wg__input_id = _write_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 2), $cg__input_which = _client_guard($scope0_reason, 3), $wg__input_which__OR__input_id = _write_guard($scope0_reason, 1), $uf__input_show = _updates_from($scope0_reason, 2), $wi__input_show__OR__input_id = _write_if($scope0_reason, 0), $ui__input_show__OR__input_id = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_id__closures = /* @__PURE__ */ new Set();
	const $input_which__closures = /* @__PURE__ */ new Set();
	_set_scope_reason($uf__input_show << 1 | $uf__input_show << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 1);
	wrap_default({
		show: input.show,
		content: _content_resume("a6", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.which ? one_default : two_default, { id: input.id }, 5, 0, 0, $wg__input_which__OR__input_id, $scope0_reason, 1);
			_try($scope1_id, "b", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html(`<p>${_text_mark($scope3_id, "a", input.id, $wg__input_id, $scope0_reason, 4)}</p>`);
				$cg__input_id && _patch_render($scope3_id, "a1");
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_id__closures, _scope($scope3_id, {
					_: $wi__input_show__OR__input_id && _scope_with_id($scope1_id),
					Ch: $wi__input_id && 2
				}), $cg__input_id && "a1", $wg__input_id);
				$wg__input_id || _resume_branch($scope3_id);
			}, () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`loading ${_text_mark($scope2_id, "a", input.id, $wg__input_id * 2)}`);
				$cg__input_id && _patch_render($scope2_id, "a0");
				_subscribe($wi__input_id && $input_id__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					Ch: $wi__input_id && 1
				}), $cg__input_id && "a0", $wg__input_id);
			}, void 0, "a2");
			_unfilled_if($scope0_reason, 3) && ($cg__input_which || $cg__input_show) && _patch_subscribe($scope1_id, "a3");
			_unfilled_if($scope0_reason, 4) && ($cg__input_id || $cg__input_show) && _patch_subscribe($scope1_id, "a4");
			_patch_render($scope1_id, "a5", ((_filled_guard($scope0_reason, 3) ? " ^e" : "") + (_filled_guard($scope0_reason, 4) ? " ^f" : "")).slice(1), $scope0_reason, 1);
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_id__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_which__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_which && "a3", $wg__input_which__OR__input_id), $cg__input_id && "a4", $wg__input_which__OR__input_id);
			$wg__input_which__OR__input_id || _resume_branch($scope1_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, {
		e: $wi__input_show__OR__input_id && ($ui__input_show__OR__input_id || _unfilled_if($scope0_reason, 1)) && input.which,
		f: input.id,
		h: $wi__input_id && $input_id__closures,
		g: _write_if($scope0_reason, 3) && $input_which__closures,
		a: _existing_scope($childScope)
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_show__OR__input_id && _patch_write($scope0_id, "xe", input.which, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "a7", "e"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xf", input.id, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a8", "f"));
}, 1);
