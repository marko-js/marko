// tags/rows.marko
const $template = "<p> </p><!><!>";
const $walks = "D l%c";
const $setup$1 = [[]];
_shells({
	b8: "b8",
	b2: "b2",
	b3: "b3,",
	b12: [[[[
		"Ta",
		"b3",
		"b2"
	]]], ";b%;<!><!><!>"],
	b9: "b9,",
	b13: [[[[
		"Ta",
		"b9",
		"b8"
	]]], ";b%;<!><!><!>"],
	b: "b;D l%;<p> </p><!><!>",
	b11: [[[["Pb", "b13"], ["Pa", "b12"]]], ";b%b%;<!><!><!><!>"]
});
var rows_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 1), $sg__input_promise = _server_guard($scope0_reason, 2), $wi__input_promise = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_html(`<p>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.promise, (value) => {
			const $scope4_id = _scope_id();
			const $await_content2__value__closures = /* @__PURE__ */ new Set();
			_filled_guard($scope0_reason, 2) && _patch_write($scope4_id, "xc", value, !$sg__input_promise);
			_try($scope4_id, "a", () => {
				_scope_reason();
				const $scope5_id = _scope_id();
				_script($scope5_id, "b0", 0, _filled_guard($scope0_reason, 2));
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope5_id, "b1", $cg__input_promise);
				_subscribe(_unfilled_if($scope0_reason, 2) && $await_content2__value__closures, _scope($scope5_id, { _: _scope_with_id($scope4_id) }), $cg__input_promise && "b1", 0);
				_resume_branch($scope5_id);
			}, void 0, () => {
				_scope_reason();
				_scope_id();
				_html("failed");
			}, 0, "b2", "b3");
			_scope($scope4_id, {
				c: value,
				i: $wi__input_promise && $await_content2__value__closures
			});
		}, 1, 0, 0, 0, $scope0_reason, 2);
		_await($scope1_id, "b", input.promise, (value) => {
			const $scope2_id = _scope_id();
			const $await_content__value__closures = /* @__PURE__ */ new Set();
			_filled_guard($scope0_reason, 2) && _patch_write($scope2_id, "xc", value, !$sg__input_promise);
			_try($scope2_id, "a", () => {
				_scope_reason();
				const $scope3_id = _scope_id(), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 2);
				_unfilled_if($scope0_reason, 1) && $cg__input_label && _patch_subscribe($scope3_id, "b5");
				_unfilled_if($scope0_reason, 2) && $cg__input_promise && _patch_subscribe($scope3_id, "b6");
				_script($scope3_id, "b4", 0, ($fg__input_label || $fg__input_promise) && ($cg__input_label || $cg__input_promise ? 2 : 1), (($fg__input_label ? " ^^^e" : "") + ($fg__input_promise ? " ^c" : "")).slice(1), "b7", $scope0_reason, 0);
				_subscribe(_unfilled_if($scope0_reason, 2) && $await_content__value__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), $cg__input_label && "b5", 0), $cg__input_promise && "b6", 0);
				_resume_branch($scope3_id);
			}, void 0, () => {
				_scope_reason();
				_scope_id();
				_html("failed");
			}, 0, "b8", "b9");
			_scope($scope2_id, {
				c: value,
				i: $wi__input_promise && $await_content__value__closures
			});
		}, 1, 0, 0, 0, $scope0_reason, 2);
		$cg__input_promise && _patch_render($scope1_id, "b10");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "b", 1, 1, 1, 0, 0, "b11", 0, 0);
	_scope($scope0_id, {
		e: input.label,
		g: _write_if($scope0_reason, 1) && $input_label__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&b`)($walks)};${((_w0) => `${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_label << 1 | $uf__input_label << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	rows_default({
		promise: resolveAfter(1, 1),
		label: input.label
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
