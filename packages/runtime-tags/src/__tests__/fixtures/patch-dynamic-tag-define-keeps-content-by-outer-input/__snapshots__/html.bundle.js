// tags/holder.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b2: "b2;D ;<b> </b>",
	b0: "b0;b%;<!><!><!>",
	b: "b;b%;<!><!><!>",
	b7: "b7;b%;<!><!><!>"
});
var holder_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_open = _client_guard($scope0_reason, 3), $wg__input_open = _write_guard($scope0_reason, 3), $wi__input_open__OR__input_flat = _write_if($scope0_reason, 0), $cg__input_note = _client_guard($scope0_reason, 5), $wg__input_note = _write_guard($scope0_reason, 5), $ui__input_flat = _unfilled_if($scope0_reason, 4), $wi__input_flat = _write_if($scope0_reason, 4), $cg__input_flat = _client_guard($scope0_reason, 4), $wi__input_open = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_open__closures = /* @__PURE__ */ new Set();
	const $input_note__closures = /* @__PURE__ */ new Set();
	const Fold = { content: _content_resume("b0", ({ content }) => {
		const $scope1_id = _scope_id(), $ui__input_open = _unfilled_if($scope0_reason, 3);
		const $scope1_reason = _scope_reason(), $wi__content = _write_if($scope1_reason, 0);
		$ui__input_open && _patch_write($scope1_id, "xd", content);
		_if(() => {
			if (input.open) {
				const $scope3_id = _scope_id();
				_dynamic_tag($scope3_id, "a", content, {}, 2, 0, 0, _write_guard($scope1_reason, 0));
				($wi__input_open || $wi__content) && _scope($scope3_id, { _: $wi__content && _scope_with_id($scope1_id) });
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_open, 1, 0, 0, ["b7"], $scope0_reason, 3);
		$cg__input_open && _patch_render($scope1_id, "b8", "d");
		$cg__input_open && _patch_render($scope1_id, "b1");
		$wi__input_open__OR__input_flat && _subscribe($ui__input_open && $input_open__closures, _scope($scope1_id, {
			d: $ui__input_open && content,
			_: _scope_with_id($scope0_id)
		}), $cg__input_open && "b1", $wg__input_open);
		$wg__input_open || $wi__input_open__OR__input_flat && _resume_branch($scope1_id);
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 4) ? 0 : input.flat ? "p" : Fold, {}, 10, _content_resume("b2", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope2_id, "a", input.note, $wg__input_note, $scope0_reason, 5)}</b>`);
		_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope2_id, "b3", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_note__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_note && "b3", $wg__input_note);
		$wg__input_note || _resume_branch($scope2_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 5) && _patch_write($scope0_id, "xf", input.note) && _patch_subscribers($scope0_id, "b6", "f"), { f: input.note })]), 0, _write_guard($scope0_reason, 4), $scope0_reason, 4);
	$ui__input_flat && _patch_write($scope0_id, "wg", Fold, 1);
	$cg__input_flat && _patch_render($scope0_id, "b4");
	_scope($scope0_id, {
		d: $wi__input_flat && ($ui__input_flat || _unfilled_if($scope0_reason, 3)) && input.open,
		f: $wi__input_flat && ($ui__input_flat || _unfilled_if($scope0_reason, 5)) && input.note,
		g: $ui__input_flat && Fold,
		i: $wi__input_open && $input_open__closures,
		j: _write_if($scope0_reason, 5) && $input_note__closures
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_flat && _patch_write($scope0_id, "xd", input.open, !_server_guard($scope0_reason, 3)) && $cg__input_flat && _patch_subscribers($scope0_id, "b5", "d"), _filled_guard($scope0_reason, 5) && $ui__input_flat && _patch_write($scope0_id, "xf", input.note, !_server_guard($scope0_reason, 5)) && _patch_subscribers($scope0_id, "b6", "f"));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button>toggle</button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_note = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(226 | ($uf__input_note << 3 | $uf__input_note << 11));
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	holder_default({
		open,
		note: input.note
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", open);
	_scope($scope0_id, {
		f: open,
		b: _existing_scope($childScope)
	});
}, 1);
