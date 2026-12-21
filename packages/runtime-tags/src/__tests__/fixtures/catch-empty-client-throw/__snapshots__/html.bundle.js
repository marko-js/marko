// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $failed__closures = /* @__PURE__ */ new Set();
	let failed = 0;
	_html(`<button>fail</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<span>${_text_mark($scope1_id, "a", "first")}</span>`);
		_subscribe($failed__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1");
	}, void 0, 1);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<span>${_text_mark($scope2_id, "a", "second")}</span>`);
		_subscribe($failed__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			Ce: 1
		}), "a2");
	}, void 0, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "a", err.message, _write_guard($scope3_reason, 0))}</b>`);
		_write_if($scope3_reason, 0) && _scope($scope3_id, {});
	}, 0, "a3");
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		d: failed,
		e: $failed__closures
	});
}, 1);
