// tags/wrap.marko
const $template = "<div><!></div>";
const $setup = [[]];
_shells({ b: "b;D%;<div><!></div>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a4: "a4;b%=B4;<!><!><!>",
	a: "a !a9;b%b%b D ;<!><!><!><button> </button>",
	a3: "a3;D ;<b> </b>",
	a5: "a5;D ;<i> </i>",
	a6: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l")};${$template}`],
	a7: "a7;D ;<span> </span>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_rows_length = _write_guard($scope0_reason, 1), $cg__input_rows_length = _client_guard($scope0_reason, 1), $wi__input_rows_length = _write_if($scope0_reason, 1), $sg__input_rows = _server_guard($scope0_reason, 0), $cg__input_rows = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let read = "none";
	_if(() => {
		if (globalThis.__PATCH_HOIST_REJECTS__) {
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "a", input.rows.length, $wg__input_rows_length, $scope0_reason, 1)}</b>`);
			$cg__input_rows_length && _patch_render($scope1_id, "a1");
			_scope($scope1_id, { _: $wi__input_rows_length && _scope_with_id($scope0_id) });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<i>${_text_mark($scope2_id, "a", input.rows.length, $wg__input_rows_length, $scope0_reason, 1)}</i>`);
			$cg__input_rows_length && _patch_render($scope2_id, "a2");
			_scope($scope2_id, { _: $wi__input_rows_length && _scope_with_id($scope0_id) });
			return 1;
		}
	}, $scope0_id, "a", 1, 0, 1, 0, 0, ["a3", "a5"], 0, 0);
	_for_of(input.rows, (row) => {
		const $scope3_id = _scope_id();
		const $wrap_content__subscribers = /* @__PURE__ */ new Set();
		const $for_content__row_items__closures = /* @__PURE__ */ new Set();
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope3_id, "a", 0);
		wrap_default({ content: _content("a4", () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_for_of(row.items, (item) => {
				const $scope5_id = _scope_id(), $fg__input_rows = _filled_guard($scope0_reason, 0);
				$fg__input_rows && _patch_write($scope5_id, "xd", item?.label, !$sg__input_rows);
				const label = _bind_resume(() => row.id + ":" + item.label, "a0", $scope5_id);
				$fg__input_rows && _patch_write($scope5_id, "xf", label, !$sg__input_rows);
				_html(`<span>${_text_mark($scope5_id, "a", item.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</span>`);
				_scope($scope5_id, {
					d: item?.label,
					f: label,
					_: _scope_with_id($scope4_id)
				});
			}, "id", $scope4_id, "a", 1, 1, 1, 0, 0, "a7", $scope0_reason, 0);
			$cg__input_rows && _patch_render($scope4_id, "a8");
			_subscribe(_unfilled_if($scope0_reason, 0) && $for_content__row_items__closures, _subscribe($wrap_content__subscribers, _scope($scope4_id, { _: _scope_with_id($scope3_id) })), $cg__input_rows && "a8");
		}, $scope3_id, 0) });
		_patch_child_end();
		_scope($scope3_id, {
			M: row?.id,
			B4: $wrap_content__subscribers,
			k: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $for_content__row_items__closures,
			a: _existing_scope($childScope)
		});
	}, "id", $scope0_id, "b", 1, 1, 1, 0, 0, "a6", $scope0_reason, 0);
	_html(`<button>${_text_mark($scope0_id, "d", read, 1, 0, 0)}</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a9");
	_scope($scope0_id, {});
}, 1);
