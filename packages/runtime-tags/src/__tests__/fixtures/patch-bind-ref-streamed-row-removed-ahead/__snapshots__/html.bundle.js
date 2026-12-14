// tags/child.marko
const $template = "<button class=hold>hold <!></button>";
const $walks = " Db%l";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0; Db%;<button class=hold>hold <!></button>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button class=hold>hold ${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { d: input }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({
	a3: "a3;b%;<!><!><!>",
	a4: [[[["Pa", "a3"]]], ";b%;<!><!><!>"],
	a: "a !a8;b%b D ;<!><!><button class=call> </button>",
	a5: [[[[
		"Ta",
		"a4",
		"",
		"a7"
	]]], ";b%;<!><!><!>"],
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_rows = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let held = null;
	let shown = "none";
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		const $for_content__row_items__closures = /* @__PURE__ */ new Set();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", row.items, (items) => {
				const $scope3_id = _scope_id();
				_for_of(items, (item) => {
					const $scope4_id = _scope_id();
					_filled_guard($scope0_reason, 0) && _patch_write($scope4_id, "xd", item?.label, !_server_guard($scope0_reason, 0));
					_set_scope_reason($uf__input_rows << 1 | $uf__input_rows << 3);
					const $childScope = _peek_scope_id($scope4_id, "a", 0);
					child_default({
						actions: { read: _bind_resume(() => item.label, "a0", $scope4_id) },
						label: item.label,
						hold: _bind_resume(function(actions) {
							held = actions;
						}, "a1", $scope4_id)
					});
					_patch_child_end();
					_scope($scope4_id, {
						d: item?.label,
						_: _scope_with_id($scope3_id),
						a: _existing_scope($childScope)
					});
				}, "id", $scope3_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 0);
				_scope($scope3_id, {});
			}, 1, 0, 0, 0, $scope0_reason, 0);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a6", 1);
			_subscribe(_unfilled_if($scope0_reason, 0) && $for_content__row_items__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 0) && "a6", 0);
			_resume_branch($scope2_id);
		}, () => {
			_scope_reason();
			_scope_id();
			_html("<em>loading</em>");
		}, void 0, "a7");
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			e: _write_if($scope0_reason, 0) && $for_content__row_items__closures
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a5", $scope0_reason, 0);
	_html(`<button class=call>${_text_mark($scope0_id, "c", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a8");
	_patch_let($scope0_id, "a9", held);
	_scope($scope0_id, { g: held });
}, 1);
