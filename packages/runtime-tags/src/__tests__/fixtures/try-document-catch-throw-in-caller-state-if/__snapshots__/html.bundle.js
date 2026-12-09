// tags/panel.marko
function len(data) {
	return data.label.length;
}
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.open) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "a", len(input.data), _write_guard($scope0_reason, 2))}</p>`);
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", _write_guard($scope0_reason, 0), _write_guard($scope0_reason, 1), 0, 0, 1);
	_write_if($scope0_reason, 1) && _scope($scope0_id, { e: input.data });
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_data = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_data__closures = /* @__PURE__ */ new Set();
	const $open__closures = /* @__PURE__ */ new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_set_scope_reason(10 | _write_guard($scope0_reason, 0) << 5);
		const $childScope = _peek_scope_id();
		panel_default({
			open,
			data: input.data
		});
		_subscribe($open__closures, _subscribe($wi__input_data && $input_data__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		}), "a0", 0), "a1", 0);
		_resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("caught");
	}, 0, "a2");
	_script($scope0_id, "a3");
	_scope($scope0_id, {
		f: open,
		g: $wi__input_data && $input_data__closures,
		h: $open__closures
	});
}, 1);
