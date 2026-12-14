// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = /* @__PURE__ */ new Set();
	let value = resolveAfter("document", 1);
	_html(`<button>reject</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", value, (text) => {
				const $scope5_id = _scope_id();
				_html(_text_mark($scope5_id, "a", text));
				_scope($scope5_id, {});
			});
			_subscribe($value__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a0", 0);
			_resume_branch($scope2_id);
		}, void 0, (error) => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_html(`caught ${_text_mark($scope4_id, "a", error.message, _write_guard($scope4_reason, 0) * 2)}`);
			_write_if($scope4_reason, 0) && _scope($scope4_id, {});
		}, 0, "a1");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "a2");
	_script($scope0_id, "a3");
	_scope($scope0_id, { d: $value__closures });
}, 1);
