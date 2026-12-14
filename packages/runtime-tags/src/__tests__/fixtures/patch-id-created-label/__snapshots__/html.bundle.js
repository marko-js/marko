// tags/card.marko
const $template = "<button>clear</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0; b%;<button>clear</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<button>clear</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : c, {}, 2, 0, 0, 1, _client_guard($scope0_reason, 0) << 1, 0, 1);
	_script($scope0_id, "b0");
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a1: "a1",
	a: "a;b%b%b%b%;<!><!><!><!><!><!>",
	a2: "a2; b%;<input><!><!>",
	a0: "a0; D ;<label> </label>",
	a3: "a3; ;<label>field</label>",
	a4: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 3), $wg__input_show__OR__input_on = _write_guard($scope0_reason, 1), $cr__input_show__OR__input_on = _client_renders($scope0_reason, 1), $ui__input_show__OR__input_on = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 3), $ui__input_items__OR__input_on = _unfilled_if($scope0_reason, 0), $ui__input_show2 = _unfilled_if($scope0_reason, 3), $fg__input_show = _filled_guard($scope0_reason, 3), $fg__input_on = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $ui__input_show = _unfilled_if($scope0_reason, 3);
		const uid = _id("A");
		_html(`<input${_attr("id", uid, $scope1_id, "a", 0, 0)}>`);
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_html(`<label${_attr("for", uid, $scope2_id, "a", 0, 0)}>${_text_mark($scope2_id, "b", item.key, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</label>`);
				!$cg__input_show && _unfilled_if() && _patch_write($scope1_id, "wd", uid);
				_scope($scope2_id, {});
				return 0;
			}
		}, $scope1_id, "b", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["a0"], $scope0_reason, 3);
		$ui__input_show && _patch_write($scope1_id, "wd", uid, 1);
		$cg__input_show && _patch_render($scope1_id, "a5");
		_scope($scope1_id, {
			M: $ui__input_show && item?.key,
			d: $ui__input_show && uid,
			_: $wi__input_show && _scope_with_id($scope0_id)
		});
	}, "key", $scope0_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 2);
	const Field = { content: _content_resume("a1", ({ show }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		const uid = _id("B");
		_html(`<input${_attr("id", uid, $scope3_id, "a", 0, 0)}>`);
		_if(() => {
			if (show) {
				const $scope4_id = _scope_id();
				_html(`<label${_attr("for", uid, $scope4_id, "a", 0, 0)}>field</label>`);
				_unfilled_if() && _patch_write($scope3_id, "wf", uid);
				_scope($scope4_id, {});
				return 0;
			}
		}, $scope3_id, "b", 1, _write_guard($scope3_reason, 0), 1, 0, 0, ["a3"]);
		_unfilled_if() && _patch_write($scope3_id, "wf", uid, 1);
		_scope($scope3_id, { f: _unfilled_if($scope3_reason, 0) && uid });
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "b", $cr__input_show__OR__input_on ? 0 : input.on ? Field : null, { show: input.show }, 1, 0, 0, $wg__input_show__OR__input_on, $scope0_reason, 1);
	_dynamic_tag($scope0_id, "c", $cr__input_show__OR__input_on ? 0 : input.on ? Field : null, { show: input.show }, 9, 0, 0, $wg__input_show__OR__input_on, $scope0_reason, 1);
	_for_of(input.rows, (row) => {
		const $scope5_id = _scope_id();
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope5_id, "a", 2);
		card_default({ content: _content_resume("a6", () => {
			_scope_reason();
			const $scope6_id = _scope_id();
			const uid = _id("C");
			_html(`<input${_attr("id", uid)}><label${_attr("for", uid)}>${_escape(row.id)}</label>`);
			_scope($scope6_id, { _: _scope_with_id($scope5_id) });
		}, $scope5_id) });
		_patch_child_end();
		_scope($scope5_id, {
			M: row?.id,
			a: _existing_scope($childScope)
		});
	}, "id", $scope0_id, "d", 1, 1, 1, 0, 0, "a4", $scope0_reason, 5);
	$ui__input_show__OR__input_on && _patch_write($scope0_id, "wk", Field, 1);
	$fg__input_show && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "a5", "h");
	_patch_render($scope0_id, "a7", (($fg__input_show ? " h" : "") + ($fg__input_on ? " i" : "")).slice(1), $scope0_reason, 1);
	_scope($scope0_id, {
		h: _write_if($scope0_reason, 0) && ($ui__input_items__OR__input_on || $ui__input_show__OR__input_on || $ui__input_show2) && input.show,
		i: $wi__input_show && $ui__input_show__OR__input_on && input.on,
		k: $ui__input_show__OR__input_on && Field
	}) || ($fg__input_show && $ui__input_items__OR__input_on && _patch_write($scope0_id, "xh", input.show, !_server_guard($scope0_reason, 3)), $fg__input_on && $ui__input_show2 && _patch_write($scope0_id, "xi", input.on, !_server_guard($scope0_reason, 4)));
}, 1);
